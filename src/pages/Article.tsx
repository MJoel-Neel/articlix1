import { NavLink, useLoaderData, useLocation, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import type { ArticleItem } from '../types'

const PAGE_SIZE = 6

export function Article() {
  const rawLoaderData = useLoaderData()
  const initial = Array.isArray(rawLoaderData) ? (rawLoaderData as ArticleItem[]) : []

  const [articles, setArticles] = useState<ArticleItem[]>(initial)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [pages, setPages] = useState(1)

  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const state = location.state as { error?: string } | null
    if (!state?.error) return
    const timer = setTimeout(() => {
      navigate('/', { replace: true, state: null })
    }, 2000)
    return () => clearTimeout(timer)
  }, [location.state, navigate])

  const handleTitleChange = (id: number, value: string) => {
    setArticles((prev) =>
      prev.map((a) => (a.id === id ? { ...a, title: value } : a)),
    )
  }

  const start = (pages - 1) * PAGE_SIZE
  const visible = articles.slice(start, start + PAGE_SIZE)
  const canLoadMore = articles.length > pages * PAGE_SIZE

  const handleMore = () => {
    if (!canLoadMore) return
    setIsLoadingMore(true)
    setTimeout(() => {
      setPages((v) => v + 1)
      setIsLoadingMore(false)
    }, 400)
  }

  const errorState = location.state as { error?: string } | null

  return (
    <div>
      {errorState?.error && (
        <div className="toast toast-top toast-end">
          <div className="alert alert-error alert-soft text-sm">
            <i className="fa-solid fa-bug" />
            <span>{errorState.error}</span>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-semibold">Les articles</h1>
        <span className="text-xs opacity-60">
          {articles.length} article{articles.length > 1 ? 's' : ''}
        </span>
      </div>

      <div className="rounded-lg border border-base-300 overflow-hidden">
        <table className="table table-sm w-full">
          <thead>
            <tr className="bg-base-200 text-xs uppercase tracking-wide">
              <th className="w-16">ID</th>
              <th>Titre</th>
              <th className="w-24">Statut</th>
              <th className="w-32 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {visible.length === 0 ? (
              <tr>
                <td colSpan={4} className="py-12 text-center opacity-70">
                  Aucun article trouvé.
                </td>
              </tr>
            ) : (
              visible.map((article) => (
                <tr key={article.id} className="hover:bg-base-200/50">
                  <td className="opacity-70">{article.id}</td>
                  <td>
                    <input
                      type="text"
                      value={article.title}
                      onChange={(e) => handleTitleChange(article.id, e.target.value)}
                      className="input input-ghost input-sm w-full focus:input-bordered"
                      aria-label={`Titre de l'article ${article.id}`}
                    />
                  </td>
                  <td>
                    <span
                      className={`badge badge-sm ${article.status ? 'badge-success badge-soft' : 'badge-ghost'}`}
                    >
                      {article.status ? 'Publié' : 'Brouillon'}
                    </span>
                  </td>
                  <td className="text-right">
                    <NavLink
                      to={`/single/${article.id}`}
                      className="btn btn-xs btn-neutral"
                    >
                      Modifier
                    </NavLink>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end mt-4">
        <button
          className="btn btn-sm btn-neutral"
          onClick={handleMore}
          disabled={isLoadingMore || !canLoadMore}
        >
          {isLoadingMore ? (
            <span className="loading loading-spinner loading-xs" />
          ) : (
            'Page suivante'
          )}
        </button>
      </div>
    </div>
  )
}