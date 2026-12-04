import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <>
      <h1>Page introuvable</h1>
      <p>
        Cette adresse ne correspond à aucune page. <Link to="/">Retour à la liste</Link>
      </p>
    </>
  )
}
