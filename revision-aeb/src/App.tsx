import { useEffect, useState } from 'react'
import Confirmation from './components/Confirmation'
import { useErreurSauvegarde, useEtat } from './lib/store'
import { useStatut } from './lib/sync'
import Accueil from './pages/Accueil'
import Bonus from './pages/Bonus'
import Donnees from './pages/Donnees'
import Examen from './pages/Examen'
import Fiches from './pages/Fiches'
import Schemas from './pages/Schemas'

const PAGES = [
  ['accueil', 'Accueil'],
  ['fiches', 'Révision QCM'],
  ['schemas', 'Schémas'],
  ['examen', 'Examen blanc'],
  ['bonus', 'Bonus'],
  ['donnees', 'Mes données'],
] as const

// #schemas-pac-09 → ['schemas', 'pac-09'] ; l'ancienne forme #/schemas/pac-09 reste acceptée.
const lireRoute = () => {
  const [, page = '', param] = /^#?\/?([^/-]*)[/-]?(.*)$/.exec(location.hash) ?? []
  return [page, param]
}

export default function App() {
  const [[page, param], setRoute] = useState(lireRoute)
  const courante = page || 'accueil'
  const etat = useEtat()
  const erreur = useErreurSauvegarde()
  const statut = useStatut()
  useEffect(() => {
    const maj = () => {
      setRoute(lireRoute())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', maj)
    return () => window.removeEventListener('hashchange', maj)
  }, [])

  const enCours = etat.examen && !etat.examen.fin
  return (
    <>
      <header className="border-b border-trait bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-x-6 px-4 pt-3 md:flex-row md:items-center md:justify-between md:pt-0">
          <a href="#accueil" className="font-bold">Révision AEB <span className="font-normal text-sourd">CSTAGN</span></a>
          <nav aria-label="Navigation principale" className="-mx-4 flex overflow-x-auto px-2">
            {PAGES.map(([cle, nom]) => (
              <a key={cle} href={`#${cle}`} aria-current={courante === cle ? 'page' : undefined}
                className={`border-b-2 px-3 py-3 text-sm whitespace-nowrap ${courante === cle ? 'border-bleu font-semibold text-bleu' : 'border-transparent text-sourd hover:text-encre'}`}>
                {nom}{cle === 'examen' && enCours ? ' (en cours)' : ''}
              </a>
            ))}
          </nav>
        </div>
      </header>
      {statut === 'erreur' && <p role="status" className="bg-ambre-pale px-4 py-2 text-center text-sm text-ambre">Votre compte ne répond pas : la progression reste sur cet appareil et sera envoyée dès que possible.</p>}
      {erreur && statut !== 'compte' && <p role="alert" className="bg-rouge-pale px-4 py-2 text-center text-sm text-rouge">Sauvegarde locale impossible (stockage plein ou bloqué). Exportez vos données avant de fermer.</p>}
      <main className="mx-auto max-w-6xl px-4 py-6 sm:py-8">
        {page === 'fiches' ? <Fiches />
          : page === 'schemas' ? <Schemas id={param} />
          : page === 'examen' ? <Examen />
          : page === 'bonus' ? <Bonus />
          : page === 'donnees' ? <Donnees />
          : <Accueil />}
      </main>
      <Confirmation />
    </>
  )
}
