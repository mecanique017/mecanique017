import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import donnees from '../src/data/questions.json'
import { comparer } from '../src/lib/compare'
import { noter, proposer, tirer } from '../src/lib/examen'
import { enQcm, estJuste } from '../src/lib/qcm'
import { duSujet, memeNotion } from '../src/lib/questions'
import { lireEtat } from '../src/lib/store'
import { fusionner } from '../src/lib/sync'
import type { ExamenEnCours, Question } from '../src/types'

const Q = donnees as Question[]
const q = (id: string) => Q.find((x) => x.id === id)!
const verdict = (id: string, repere: string, saisie: string) =>
  comparer(saisie, q(id).hotspots!.find((h) => h.id === repere)!, q(id).hotspots)

describe('données', () => {
  it.each([['pacifique:sep2026', 20, 20], ['classique:sep2026', 20, 30], ['pacifique:fev2026', 19, 20], ['classique:fev2026', 20, 20]] as const)(
    'reprend les questions et le barème : %s', (sujet, nb, total) => {
      const l = duSujet(sujet)
      expect(l.map((x) => x.numero)).toEqual(Array.from({ length: nb }, (_, i) => i + 1))
      expect(l.reduce((s, x) => s + x.bareme, 0)).toBe(total)
    })
  it('référence des questions existantes dans les récurrences', () => {
    const liees = Q.flatMap((x) => memeNotion(x.id))
    expect(liees).toHaveLength(18)
    for (const id of liees) expect(q(id), id).toBeTruthy()
  })
  it('est cohérente', () => {
    expect(new Set(Q.map((x) => x.id)).size).toBe(Q.length)
    for (const x of Q) {
      if (x.image_path) expect(existsSync(`src/assets/${x.image_path}`), x.id).toBe(true)
      if (x.type === 'qcm') expect(x.bonnes_reponses!.every((i) => x.choix![i]), x.id).toBe(true)
      if (x.type === 'schema_hotspots') expect(x.hotspots!.length && x.image_path, x.id).toBeTruthy()
      if (x.verification_requise) expect(x.note_verification, x.id).toBeTruthy()
    }
  })
  it('accepte chaque nom et alias attendu pour son propre repère', () => {
    for (const x of Q)
      for (const h of x.hotspots ?? [])
        for (const nom of [h.label, ...h.alias]) expect(comparer(nom, h, x.hotspots), `${x.id} ${h.id} ${nom}`).toBe('juste')
  })
})

describe('comparaison', () => {
  it('tolère accents, articles, pluriels et une faute de frappe', () => {
    expect(verdict('cla-08', '2', 'le ROULEMENT de roue')).toBe('juste')
    expect(verdict('cla-08', '1', 'Circlisp')).toBe('juste')
    expect(verdict('pac-20', 'A', 'pincemment')).toBe('juste')
  })
  it('distingue les réponses voisines', () => {
    expect(verdict('pac-09', '9', "support supérieur d'amortisseur")).toBe('faux')
    expect(verdict('pac-09', '7', 'biellette de barre stabilisatrice')).toBe('faux')
    expect(verdict('pac-19', '1', 'anti-horaire')).toBe('faux')
    expect(verdict('pac-19', '?', 'sens horaire')).toBe('faux')
    expect(verdict('pac-19', '?', 'sens inverse des aiguilles d’une montre')).toBe('juste')
    expect(verdict('pac-03', 'C', 'surgonflage')).toBe('faux')
    expect(verdict('pac-03', 'D', '')).toBe('vide')
  })
})

describe('examen', () => {
  const ex = (e: Partial<ExamenEnCours>): ExamenEnCours => ({ sujet: 'classique:sep2026', questionIds: [], debut: 0, fin: 60000, reponses: {}, points: {}, ...e })
  it('tire 20 questions en mixte, sans deux fois la même notion', () => {
    for (let i = 0; i < 50; i++) {
      const t = tirer('mixte')
      expect(new Set(t).size).toBe(20)
      for (const id of t) expect(memeNotion(id).some((x) => t.includes(x))).toBe(false)
    }
  })
  it('ramène la note sur 20 et borne les points au barème', () => {
    const cla = duSujet('classique:sep2026')
    expect(noter(ex({ points: Object.fromEntries(cla.map((x) => [x.id, 99])) }), cla)).toMatchObject({ points: 30, total: 30, note20: 20 })
    expect(noter(ex({ points: { 'cla-06': 3.5 } }), cla).note20).toBe(2.33)
  })
  it('propose des points pour QCM et schémas', () => {
    expect(proposer(q('cla-02'), ex({ reponses: { 'cla-02': { choix: [0, 4] } } }))).toBe(1)
    expect(proposer(q('cla-02'), ex({ reponses: { 'cla-02': { choix: [0, 1, 2, 3, 4] } } }))).toBe(0)
    expect(proposer(q('cla-08'), ex({ reponses: { 'cla-08': { reperes: { '1': 'circlips', '4': 'pivot' } } } }))).toBe(1)
    expect(proposer(q('cla-01'), ex({}))).toBeNull()
  })
})

describe('import', () => {
  it('refuse un fichier étranger et un repère incomplet', () => {
    expect(() => lireEtat({ foo: 1 })).toThrow()
    expect(() => lireEtat({ version: 1, corrections: { a: { hotspots: [{ id: '1' }] } } })).toThrow(/repère/)
  })
  it('conserve corrections et historique', () => {
    const c = { 'pac-09': { verifie: true, hotspots: [{ id: '1', x: 5, y: 5, label: 'Berceau', alias: [], demande: true }] } }
    expect(lireEtat({ version: 1, corrections: c }).corrections).toEqual(c)
  })
})

describe('sauvegarde sur le compte', () => {
  it('fusionne deux appareils sans rien perdre ni dupliquer', () => {
    const vide = lireEtat({ version: 1, corrections: {} })
    const r = (date: number) => ({ date, sujet: 'mixte', points: 1, total: 20, note20: 1, dureeMin: 5, parTheme: {} }) as never
    const f = fusionner(
      { ...vide, progression: { a: 'acquis', b: 'acquis' }, historique: [r(1), r(3)] },
      { ...vide, progression: { b: 'a_revoir' }, historique: [r(1), r(2)] },
    )
    expect(f.progression).toEqual({ a: 'acquis', b: 'a_revoir' })
    expect(f.historique.map((x) => x.date)).toEqual([1, 2, 3])
  })
})

describe('révision en QCM', () => {
  it('chaque question a au moins un QCM valable', () => {
    for (const x of Q) {
      const serie = enQcm(x)
      expect(serie.length, x.id).toBeGreaterThan(0)
      for (const c of serie) {
        const nom = `${x.id} ${c.enonce}`
        expect(new Set(c.choix).size, nom).toBe(c.choix.length)
        expect(c.choix.length, nom).toBeGreaterThanOrEqual(3)
        expect(c.bonnes.length, nom).toBeGreaterThan(0)
        expect(c.bonnes.length, nom).toBeLessThan(c.choix.length)
      }
    }
  })
  it('un schéma donne un QCM par repère demandé', () => {
    const serie = enQcm(q('pac-09'))
    expect(serie).toHaveLength(11)
    for (const c of serie) expect(c.choix[c.bonnes[0]]).toBe(q('pac-09').hotspots!.find((h) => h.id === c.repere)!.label)
  })
  it('exige toutes les bonnes réponses et elles seules', () => {
    const c = { enonce: '', choix: ['a', 'b', 'c'], bonnes: [0, 2] }
    expect([estJuste(c, [2, 0]), estJuste(c, [0]), estJuste(c, [0, 1, 2])]).toEqual([true, false, false])
  })
})
