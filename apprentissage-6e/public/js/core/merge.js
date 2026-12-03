// Fusion des résumés envoyés par plusieurs appareils d'un même enfant (ex. Safari ET appli installée sur
// iPhone, qui ont des données séparées ; ou téléphone + tablette). Règles de résolution de conflits :
// - activité (journal, XP, compteurs) : les appareils travaillent sur des séances DIFFÉRENTES → on additionne ;
// - maîtrise d'un chapitre : on garde la mesure de l'appareil qui a le plus d'essais (la plus fiable) ;
// - listes (badges, diplômes, rédactions, historique) : union sans doublon, triée par date ;
// - état « courant » (profil, mission, messages lus) : celui de l'appareil le plus récemment actif.
// Fonction pure (sans DOM ni réseau), utilisée par l'appli parents et par les tests.

const sumNum = (a = 0, b = 0) => (Number(a) || 0) + (Number(b) || 0);
const recent = (s) => s?.lastActive || s?.sentAt || '';
function uniqBy(list, key) {
  const seen = new Set();
  return list.filter((x) => { const k = key(x); if (seen.has(k)) return false; seen.add(k); return true; });
}

/**
 * @param {object} devices  { deviceId: snapshot } renvoyé par m6_pull
 * @param {object} [fallback] ancien résumé unique (versions précédentes)
 * @returns {object} un résumé fusionné, au même format qu'un résumé simple, + `deviceCount` et `devicesInfo`
 */
export function mergeSnapshots(devices, fallback = null) {
  const list = Object.values(devices && typeof devices === 'object' ? devices : {}).filter((s) => s && typeof s === 'object');
  if (!list.length) return fallback ? { ...fallback, deviceCount: 1, devicesInfo: [] } : null;
  const byRecent = [...list].sort((a, b) => (recent(b) > recent(a) ? 1 : -1));
  const latest = byRecent[0];
  if (list.length === 1) return { ...latest, deviceCount: 1, devicesInfo: [info(latest)] };

  // Journal quotidien : addition jour par jour (et par matière).
  const log = {};
  for (const s of list) for (const [d, r] of Object.entries(s.log || {})) {
    const cur = log[d] || (log[d] = { answered: 0, correct: 0, ms: 0, xp: 0, subjects: {} });
    for (const k of ['answered', 'correct', 'ms', 'xp']) cur[k] = sumNum(cur[k], r?.[k]);
    for (const [sub, n] of Object.entries(r?.subjects || {})) cur.subjects[sub] = sumNum(cur.subjects[sub], n);
  }
  // Compteurs : addition ; record de série : maximum.
  const stats = {};
  for (const s of list) for (const [k, v] of Object.entries(s.stats || {})) stats[k] = k.startsWith('best') ? Math.max(stats[k] || 0, Number(v) || 0) : sumNum(stats[k], v);
  // Chapitres : la mesure de l'appareil qui a le plus d'essais ; date de dernière pratique la plus récente.
  const chapters = new Map();
  for (const s of list) for (const c of s.chapters || []) {
    const cur = chapters.get(c.id);
    if (!cur) { chapters.set(c.id, { ...c }); continue; }
    const best = (c.attempts || 0) > (cur.attempts || 0) ? { ...c } : { ...cur };
    best.lastSeen = [cur.lastSeen, c.lastSeen].filter(Boolean).sort().pop() || null;
    best.due = [cur.due, c.due].filter(Boolean).sort()[0] || null;
    best.weak = [...new Set([...(cur.weak || []), ...(c.weak || [])])].slice(0, 2);
    chapters.set(c.id, best);
  }
  const today = latest.daily || {};
  const daily = { goal: today.goal || 60, xp: 0, reached: false };
  const day = (latest.sentAt || '').slice(0, 10);
  for (const s of list) if ((s.sentAt || '').slice(0, 10) === day) daily.xp += Number(s.daily?.xp) || 0;
  // Moyennes sous 8/20 (dernier appareil utilisé) : l'objectif n'est atteint que si aucune matière n'est sous la barre.
  daily.below8 = Array.isArray(today.below8) ? today.below8.filter((b) => b && typeof b.subject === 'string').slice(0, 12) : [];
  daily.reached = daily.xp >= daily.goal && !daily.below8.length;
  const all = (k) => list.flatMap((s) => s[k] || []);
  const byDateDesc = (a, b) => ((b.date || '') > (a.date || '') ? 1 : -1);

  return {
    ...latest,
    xp: list.reduce((a, s) => a + (Number(s.xp) || 0), 0),
    streak: { current: Math.max(...list.map((s) => s.streak?.current || 0)), best: Math.max(...list.map((s) => s.streak?.best || 0)) },
    daily,
    stats,
    log,
    lastLogDay: list.map((s) => s.lastLogDay).filter(Boolean).sort().pop() || null,
    lastActive: list.map(recent).filter(Boolean).sort().pop() || null,
    chapters: [...chapters.values()],
    history: uniqBy(all('history').sort(byDateDesc), (h) => `${h.date}|${h.chapterId}|${h.score}|${h.total}`).slice(0, 20),
    review: list.reduce((a, s) => a + (Number(s.review) || 0), 0),
    due: [...new Set(all('due'))],
    badges: uniqBy(all('badges'), (b) => b.name),
    diplomas: uniqBy(all('diplomas').sort(byDateDesc), (d) => `${d.title}|${d.date}|${d.mention}`),
    redactions: uniqBy(all('redactions').sort(byDateDesc), (r) => `${r.date}|${r.topic}|${(r.text || '').slice(0, 40)}`).slice(0, 10),
    readMessages: [...new Set(all('readMessages'))],
    deviceCount: list.length,
    devicesInfo: byRecent.map(info),
  };
}
function info(s) {
  return { kind: s.device?.kind || '?', standalone: !!s.device?.standalone, lastActive: recent(s), xp: Number(s.xp) || 0, answered: Number(s.stats?.answered) || 0 };
}
