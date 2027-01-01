import { useEffect, useRef, useState } from 'react'

interface Demande { texte: string; action: string; repondre: (ok: boolean) => void }
let ouvrir: ((d: Demande) => void) | undefined

/** Remplace window.confirm, bloqué dans les pages hébergées et peu lisible sur téléphone. */
export const demander = (texte: string, action: string) =>
  new Promise<boolean>((repondre) => (ouvrir ? ouvrir({ texte, action, repondre }) : repondre(false)))

export default function Confirmation() {
  const [d, setD] = useState<Demande>()
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    ouvrir = setD
    return () => { ouvrir = undefined }
  }, [])
  useEffect(() => { if (d) ref.current?.showModal() }, [d])
  const fermer = (ok: boolean) => { d?.repondre(ok); ref.current?.close(); setD(undefined) }
  return (
    <dialog ref={ref} aria-labelledby="confirmation" onCancel={(e) => { e.preventDefault(); fermer(false) }}
      className="m-auto w-[min(26rem,calc(100vw-2rem))] rounded-lg border border-trait bg-white p-5 text-encre backdrop:bg-encre/50">
      <p id="confirmation">{d?.texte}</p>
      <div className="mt-5 flex flex-wrap justify-end gap-3">
        <button type="button" className="btn" onClick={() => fermer(false)}>Annuler</button>
        <button type="button" className="btn btn-1" onClick={() => fermer(true)}>{d?.action}</button>
      </div>
    </dialog>
  )
}
