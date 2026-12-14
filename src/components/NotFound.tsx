import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center gap-3">
      <p className="text-5xl font-semibold opacity-30">404</p>
      <h1 className="text-lg font-medium">Page introuvable</h1>
      <Link to="/" className="btn btn-sm btn-neutral mt-2">
        Retour aux articles
      </Link>
    </div>
  )
}