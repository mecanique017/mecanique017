-- Mission 6e : lien enfant -> application parents (déjà appliqué sur le projet Supabase « endurance-saas »).
-- Le code famille n'est jamais stocké en clair (seulement son SHA-256). Table fermée (RLS sans règle) :
-- tout passe par les fonctions m6_push / m6_pull / m6_message / m6_unlink, qui exigent le code secret.
create table if not exists public.m6_family (
  code_hash text primary key,
  snapshot jsonb not null default '{}'::jsonb,
  messages jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.m6_family enable row level security;
revoke all on public.m6_family from anon, authenticated;

create or replace function public.m6_hash(p_code text) returns text
language sql immutable set search_path = '' as $$
  select encode(sha256(convert_to('m6family:' || upper(regexp_replace(coalesce(p_code,''), '[^A-Za-z0-9]', '', 'g')), 'UTF8')), 'hex')
$$;

create or replace function public.m6_check(p_code text) returns void
language plpgsql immutable set search_path = '' as $$
begin
  if length(regexp_replace(coalesce(p_code,''), '[^A-Za-z0-9]', '', 'g')) < 16 then
    raise exception 'code invalide';
  end if;
end $$;

-- L'appli enfant envoie son résumé ; renvoie les messages des parents.
create or replace function public.m6_push(p_code text, p_snapshot jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v_msgs jsonb;
begin
  perform public.m6_check(p_code);
  if p_snapshot is null or jsonb_typeof(p_snapshot) <> 'object' or length(p_snapshot::text) > 100000 then
    raise exception 'résumé invalide';
  end if;
  insert into public.m6_family(code_hash, snapshot, updated_at)
  values (public.m6_hash(p_code), p_snapshot, now())
  on conflict (code_hash) do update set snapshot = excluded.snapshot, updated_at = now()
  returning messages into v_msgs;
  return coalesce(v_msgs, '[]'::jsonb);
end $$;

-- L'appli parents lit le résumé.
create or replace function public.m6_pull(p_code text) returns jsonb
language plpgsql security definer stable set search_path = '' as $$
declare r public.m6_family;
begin
  perform public.m6_check(p_code);
  select * into r from public.m6_family where code_hash = public.m6_hash(p_code);
  if not found then return null; end if;
  return jsonb_build_object('snapshot', r.snapshot, 'messages', r.messages, 'updated_at', r.updated_at);
end $$;

-- Un parent envoie un mot d'encouragement (20 derniers conservés).
create or replace function public.m6_message(p_code text, p_text text, p_from text default 'Papa/Maman') returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v_msgs jsonb;
begin
  perform public.m6_check(p_code);
  if p_text is null or length(trim(p_text)) = 0 or length(p_text) > 280 then
    raise exception 'message invalide';
  end if;
  update public.m6_family
     set messages = (
       select coalesce(jsonb_agg(m order by (m->>'at')), '[]'::jsonb) from (
         select m from jsonb_array_elements(messages || jsonb_build_array(jsonb_build_object(
           'id', gen_random_uuid(), 'text', trim(p_text), 'from', left(coalesce(nullif(trim(p_from),''),'Papa/Maman'), 30), 'at', now()))) m
         order by (m->>'at') desc limit 20) t)
   where code_hash = public.m6_hash(p_code)
  returning messages into v_msgs;
  if v_msgs is null then raise exception 'famille inconnue'; end if;
  return v_msgs;
end $$;

-- Déliaison (efface toutes les données de ce code).
create or replace function public.m6_unlink(p_code text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform public.m6_check(p_code);
  delete from public.m6_family where code_hash = public.m6_hash(p_code);
end $$;

revoke all on function public.m6_hash(text), public.m6_check(text), public.m6_push(text, jsonb), public.m6_pull(text), public.m6_message(text, text, text), public.m6_unlink(text) from public;
grant execute on function public.m6_push(text, jsonb), public.m6_pull(text), public.m6_message(text, text, text), public.m6_unlink(text) to anon, authenticated;

-- ---------------------------------------------------------------------------------------------
-- Compte parent (identifiant + mot de passe) : connexion directe sur le téléphone du parent.
-- Mot de passe : bcrypt. Codes famille : chiffrés avec le mot de passe (pgp_sym_encrypt) + empreinte (réinitialisation).
-- 10 essais ratés → blocage 15 min. Les erreurs sont renvoyées en {"error": …} pour que le compteur soit enregistré.
-- (Fonctions complètes : migrations « m6_parent_accounts » et « m6_parent_accounts_errors » du projet Supabase.)
create table if not exists public.m6_accounts (
  login text primary key,
  pass_hash text not null,
  codes_enc text[] not null default '{}',
  code_hashes text[] not null default '{}',
  failed int not null default 0,
  locked_until timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.m6_accounts enable row level security;
revoke all on public.m6_accounts from anon, authenticated;
-- public.m6_account_link(p_login, p_password, p_code, p_reset) : appelée par l'appli enfant (crée / relie / réinitialise).
-- public.m6_login(p_login, p_password) : appelée par l'appli parents, renvoie {"ok": true, "codes": [...]}.

-- ---------------------------------------------------------------------------------------------
-- v2 (migration « m6_v2_devices_ai_backups ») :
-- * m6_family.devices : un résumé PAR APPAREIL ; m6_push ignore un envoi dont « seq » est inférieur au dernier
--   reçu pour le même appareil (résolution de conflits), garde 4 appareils max ; l'appli parents fusionne.
-- * m6_ai_usage + m6_ai_allow(code) : quota du relais IA (20/heure, 80/jour par famille), réservé à la clé de service.
-- * m6_backups + m6_backup_put/list/get : sauvegardes CHIFFRÉES côté appareil (AES-GCM), 7 conservées par famille.
-- * m6_unlink efface aussi sauvegardes et quota.
alter table public.m6_family add column if not exists devices jsonb not null default '{}'::jsonb;
create table if not exists public.m6_ai_usage (code_hash text not null, at timestamptz not null default now());
create table if not exists public.m6_backups (
  id bigint generated always as identity primary key, code_hash text not null, blob text not null, created_at timestamptz not null default now()
);
alter table public.m6_ai_usage enable row level security;
alter table public.m6_backups enable row level security;
revoke all on public.m6_ai_usage, public.m6_backups from anon, authenticated;
