import { useRouteError } from 'react-router-dom'

export function PageError() {
  const error = useRouteError()
  console.error(error)

  const message =
    error instanceof Error
      ? error.message
      : typeof error === 'string'
        ? error
        : 'Erreur inconnue'

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-md w-full rounded-lg border border-base-300 bg-base-100 p-6 text-center">
        <h1 className="text-lg font-semibold mb-2">Une erreur est survenue</h1>
        <p className="text-sm opacity-70">{message}</p>
      </div>
    </div>
  )
}