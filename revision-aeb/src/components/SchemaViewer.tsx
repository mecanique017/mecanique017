import { useEffect, useRef, useState, type PointerEvent as Ptr } from 'react'
import type { Verdict } from '../lib/compare'
import type { Hotspot } from '../types'

interface Props {
  src: string
  alt: string
  hotspots?: Hotspot[]
  reperes?: boolean
  noms?: boolean
  actif?: string
  verdicts?: Record<string, Verdict>
  onSelect?: (id: string) => void
  /** Édition : clic sur une zone libre. */
  onPlacer?: (x: number, y: number) => void
  /** Édition : glisser un repère. */
  onDeplacer?: (id: string, x: number, y: number) => void
}

const ZMAX = 6
const COULEURS: Partial<Record<Verdict, string>> = { juste: 'bg-vert', proche: 'bg-ambre', faux: 'bg-rouge' }

export default function SchemaViewer({ src, alt, hotspots = [], reperes = true, noms = false, actif, verdicts, onSelect, onPlacer, onDeplacer }: Props) {
  const cadre = useRef<HTMLDivElement>(null)
  const [vue, setVue] = useState({ z: 1, x: 0, y: 0 })
  const vueRef = useRef(vue)
  vueRef.current = vue
  const doigts = useRef(new Map<number, { x: number; y: number }>())
  const geste = useRef<{ id?: string; bouge: boolean; x: number; y: number }>({ bouge: false, x: 0, y: 0 })

  const appliquer = (z: number, x: number, y: number) => {
    const { width, height } = cadre.current!.getBoundingClientRect()
    z = Math.min(ZMAX, Math.max(1, z))
    const v = { z, x: Math.min(0, Math.max(width * (1 - z), x)), y: Math.min(0, Math.max(height * (1 - z), y)) }
    vueRef.current = v
    setVue(v)
  }
  /** Zoome en gardant fixe le point (cx, cy) de l'écran. */
  const zoomer = (facteur: number, cx?: number, cy?: number) => {
    const r = cadre.current!.getBoundingClientRect()
    const px = (cx ?? r.left + r.width / 2) - r.left
    const py = (cy ?? r.top + r.height / 2) - r.top
    const { z, x, y } = vueRef.current
    const nz = Math.min(ZMAX, Math.max(1, z * facteur))
    appliquer(nz, px - ((px - x) * nz) / z, py - ((py - y) * nz) / z)
  }

  useEffect(() => setVue({ z: 1, x: 0, y: 0 }), [src])
  useEffect(() => {
    const el = cadre.current!
    // Ctrl + molette (ou pincement du pavé tactile) : la molette seule continue de faire défiler la page.
    const molette = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return
      e.preventDefault()
      zoomer(Math.exp(-e.deltaY / 300), e.clientX, e.clientY)
    }
    el.addEventListener('wheel', molette, { passive: false })
    return () => el.removeEventListener('wheel', molette)
  }, [])

  const enPourcent = (e: Ptr) => {
    const r = cadre.current!.getBoundingClientRect()
    const { z, x, y } = vueRef.current
    const borner = (n: number) => Math.round(Math.min(100, Math.max(0, n)) * 100) / 100
    return [borner(((e.clientX - r.left - x) / (r.width * z)) * 100), borner(((e.clientY - r.top - y) / (r.height * z)) * 100)] as const
  }

  const descendre = (e: Ptr<HTMLDivElement>) => {
    if (e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    doigts.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (doigts.current.size === 1)
      geste.current = { id: (e.target as HTMLElement).closest<HTMLElement>('[data-repere]')?.dataset.repere, bouge: false, x: e.clientX, y: e.clientY }
    else geste.current.bouge = true
  }
  const bouger = (e: Ptr) => {
    const avant = doigts.current.get(e.pointerId)
    if (!avant) return
    const ici = { x: e.clientX, y: e.clientY }
    const g = geste.current
    if (doigts.current.size === 2) {
      const autre = [...doigts.current].find(([id]) => id !== e.pointerId)![1]
      const d = (a: typeof ici) => Math.hypot(a.x - autre.x, a.y - autre.y) || 1
      zoomer(d(ici) / d(avant), (ici.x + autre.x) / 2, (ici.y + autre.y) / 2)
    } else {
      if (!g.bouge && Math.hypot(ici.x - g.x, ici.y - g.y) < 5) return
      g.bouge = true
      if (g.id && onDeplacer) onDeplacer(g.id, ...enPourcent(e))
      else appliquer(vueRef.current.z, vueRef.current.x + ici.x - avant.x, vueRef.current.y + ici.y - avant.y)
    }
    doigts.current.set(e.pointerId, ici)
  }
  const lever = (e: Ptr, annule = false) => {
    if (!doigts.current.delete(e.pointerId) || annule || geste.current.bouge) return
    if (geste.current.id) onSelect?.(geste.current.id)
    else onPlacer?.(...enPourcent(e))
  }

  return (
    <div>
      <div ref={cadre} onPointerDown={descendre} onPointerMove={bouger} onPointerUp={(e) => lever(e)} onPointerCancel={(e) => lever(e, true)}
        style={{ touchAction: vue.z > 1 || onDeplacer ? 'none' : 'pan-y' }}
        className={`relative overflow-hidden rounded-md border border-trait bg-white select-none ${onPlacer ? 'cursor-crosshair' : vue.z > 1 ? 'cursor-grab' : ''}`}>
        <div style={{ transform: `translate(${vue.x}px, ${vue.y}px) scale(${vue.z})`, transformOrigin: '0 0' }}>
          <img src={src} alt={alt} draggable={false} className="block h-auto w-full" />
        </div>
        {reperes && hotspots.map((h) => (
          <div key={h.id} className="absolute top-0 left-0 h-0 w-full" style={{ transform: `translate(${vue.x}px, ${vue.y}px)` }}>
            {/* Position calculée hors du calque zoomé : les repères gardent une taille constante. */}
            <Repere h={h} z={vue.z} noms={noms && actif === h.id} actif={actif === h.id} couleur={COULEURS[verdicts?.[h.id] ?? 'vide']} cadre={cadre} onSelect={onSelect} />
          </div>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <button type="button" className="btn" onClick={() => zoomer(1 / 1.5)} disabled={vue.z <= 1} aria-label="Dézoomer">−</button>
        <span className="w-14 text-center text-sm tabular-nums">{Math.round(vue.z * 100)} %</span>
        <button type="button" className="btn" onClick={() => zoomer(1.5)} disabled={vue.z >= ZMAX} aria-label="Zoomer">+</button>
        <button type="button" className="btn" onClick={() => appliquer(1, 0, 0)} disabled={vue.z === 1}>Vue entière</button>
        {noms && reperes && <span className="text-sm text-sourd">Touchez un repère pour lire son nom.</span>}
        <span className="hidden text-xs text-sourd sm:inline">Ctrl + molette pour zoomer, glisser pour se déplacer</span>
      </div>
    </div>
  )
}

function Repere({ h, z, noms, actif, couleur, cadre, onSelect }: { h: Hotspot; z: number; noms: boolean; actif: boolean; couleur?: string; cadre: React.RefObject<HTMLDivElement | null>; onSelect?: (id: string) => void }) {
  const [hauteur, setHauteur] = useState(0)
  useEffect(() => {
    const el = cadre.current!
    const o = new ResizeObserver(() => setHauteur(el.clientHeight))
    o.observe(el)
    return () => o.disconnect()
  }, [cadre])
  const fond = couleur ?? (actif ? 'bg-bleu' : 'bg-repere')
  return (
    <button type="button" data-repere={h.id} aria-label={`Repère ${h.id}${noms ? ` : ${h.label}` : ''}`}
      onClick={(e) => e.detail === 0 && onSelect?.(h.id)}
      style={{ left: `${h.x * z}%`, top: (h.y / 100) * hauteur * z }}
      className={`absolute flex h-6 min-w-6 px-1 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-xs font-bold text-white ring-2 sm:h-7 sm:min-w-7 sm:text-sm ${fond} ${actif ? 'z-10 ring-bleu ring-offset-2' : 'ring-white'}`}>
      {h.id}
      {noms && (
        <span className={`pointer-events-none absolute w-max max-w-36 rounded bg-encre/90 px-1.5 py-0.5 text-[11px] leading-tight font-medium text-white sm:max-w-48 sm:text-xs ${h.y > 80 ? 'bottom-0' : h.y < 20 ? 'top-0' : 'top-1/2 -translate-y-1/2'} ${h.x > 65 ? 'right-full mr-1 text-right' : 'left-full ml-1 text-left'}`}>{h.label}</span>
      )}
    </button>
  )
}
