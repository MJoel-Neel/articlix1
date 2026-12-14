import { lazy, Suspense } from 'react'
import {
  createBrowserRouter,
  RouterProvider,
  Outlet,
  NavLink,
} from 'react-router-dom'
import { ErrorBoundary } from './components/ErrorBoundary'
import { PageError } from './components/PageError'
import { Loading } from './components/Loading'
import { NotFound } from './components/NotFound'
import { ThemeToggle } from './components/ThemeToggle'
import type { ArticleItem } from './types'

const Article = lazy(() =>
  import('./pages/Article').then((m) => ({ default: m.Article })),
)
const Single = lazy(() =>
  import('./pages/Single').then((m) => ({ default: m.Single })),
)

async function articlesLoader(): Promise<ArticleItem[]> {
  const res = await fetch('/data.json')
  if (!res.ok) throw new Error(`Impossible de charger les articles (${res.status})`)
  const data: unknown = await res.json()
  if (!Array.isArray(data)) throw new Error('Format de données invalide')
  return data as ArticleItem[]
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <Root />,
    errorElement: <PageError />,
    children: [
      {
        index: true,
        loader: articlesLoader,
        element: (
          <Suspense fallback={<Loading />}>
            <Article />
          </Suspense>
        ),
      },
      {
        path: 'single/:id',
        element: (
          <Suspense fallback={<Loading />}>
            <Single />
          </Suspense>
        ),
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
])

function Root() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-base-300">
        <nav className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
          <NavLink to="/" className="text-lg font-semibold tracking-tight">
            Articlix
          </NavLink>
          <ThemeToggle />
        </nav>
      </header>
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}

function App() {
  return (
    <ErrorBoundary>
      <RouterProvider router={router} />
    </ErrorBoundary>
  )
}

export default App