import { useParams, useNavigate, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import type { ArticleItem } from '../types'

export function Single() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const [item, setItem] = useState<ArticleItem | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    let cancelled = false
    setIsLoading(true)

    fetch('/data.json')
      .then((res) => {
        if (!res.ok) throw new Error(`Erreur réseau (${res.status})`)
        return res.json()
      })
      .then((data: unknown) => {
        if (cancelled) return
        if (!Array.isArray(data)) throw new Error('Format de données invalide')
        const found = (data as ArticleItem[]).find((p) => String(p.id) === id)
        if (!found) throw new Error('Article introuvable')
        setItem(found)
        setIsLoading(false)
      })
      .catch((err: Error) => {
        if (cancelled) return
        navigate('/', { state: { error: err.message } })
      })

    return () => {
      cancelled = true
    }
  }, [id, navigate])

  const handleSave = () => {
    setIsSaving(true)
    setTimeout(() => {
      setIsSaving(false)
      navigate('/', {
        state: {
          error: 'Désolé, impossible de modifier un fichier JSON depuis le client.',
        },
      })
    }, 600)
  }

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <span className="loading loading-spinner loading-md opacity-60" />
      </div>
    )
  }

  if (!item) {
    return (
      <div className="text-center py-16">
        <p className="opacity-70 mb-4">Article introuvable.</p>
        <Link to="/" className="btn btn-sm btn-neutral">
          Retour aux articles
        </Link>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-semibold">Éditer l'article #{item.id}</h1>
        <Link to="/" className="btn btn-ghost btn-sm">
          ← Retour
        </Link>
      </div>

      <div className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium mb-1">
            Titre
          </label>
          <input
            id="title"
            type="text"
            className="input input-bordered w-full"
            value={item.title}
            onChange={(e) => setItem({ ...item, title: e.target.value })}
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            id="status"
            type="checkbox"
            className="checkbox checkbox-sm"
            checked={item.status}
            onChange={(e) => setItem({ ...item, status: e.target.checked })}
          />
          <label htmlFor="status" className="text-sm">
            Publié
          </label>
        </div>

        <div>
          <label htmlFor="body" className="block text-sm font-medium mb-1">
            Contenu
          </label>
          <textarea
            id="body"
            className="textarea textarea-bordered w-full h-40"
            value={item.body}
            onChange={(e) => setItem({ ...item, body: e.target.value })}
          />
        </div>

        <div className="flex justify-end">
          <button
            className="btn btn-sm btn-neutral"
            onClick={handleSave}
            disabled={isSaving}
          >
            {isSaving ? (
              <>
                <span className="loading loading-spinner loading-xs" />
                Enregistrement…
              </>
            ) : (
              'Enregistrer'
            )}
          </button>
        </div>
      </div>
    </div>
  )
}