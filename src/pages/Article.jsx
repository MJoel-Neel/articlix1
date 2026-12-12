import { NavLink, useLoaderData, useLocation, useNavigate } from 'react-router-dom'
import { useState, useEffect, useCallback } from 'react'
export function Article() {
    const loaderData = useLoaderData()
    const [articles, setArticles] = useState(loaderData)
    const [isLoadingMore, setIsLoadingMore] = useState(false)
    const [pages, setPages] = useState(1)

    
    const location = useLocation()
    const navigate = useNavigate()
    useEffect(() => {
        if (!location.state?.error) return

        const timeId = setTimeout(() => {
            navigate('/', {
                replace: true,
                state: null
            })
        }, 2000)
        return () => clearTimeout(timeId)
    }, [location.state])

    const handleTitleChange = (id, value) => {
        setArticles(prevArticles => {
            return prevArticles.map(article => {
                if (article.id === id) {
                    return { ...article, title: value }
                }
                return article
            })
        })
    }

    const showArticle = (page, article) => {
        const start = (page - 1) * 6
        const end = start + 6
        return article.slice(start, end)
    }

    const visibleArticle = showArticle(pages, articles) ?? []

    const handleMore = () => {
        setIsLoadingMore(true)
        setTimeout(() => {
            setPages(v => (articles.length / 6 > v ? v + 1 : v))
            setIsLoadingMore(false)
        }, 1000)
    }

    return <div className='bg-neutral w-max m-auto rounded-xl p-5 text-neutral-content pt-5 md:w-2/3'>
        {location.state !== null && location.state?.error && (
            <div className="toast toast-top toast-end">
                <div className="alert alert-error alert-soft">
                    <i className="fa-solid fa-bug"></i>
                    <span>{location.state.error}</span>
                </div>
            </div>
        )}
        <h1 className='text-xl font-bold pb-3'>Les Articles</h1>
        <table className='table table-zebra w-full text-center table-border-2 
        border-neutral-content/50'>
            <thead>
                <tr className='bg-orange-500/30 text-primary-content'>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>

            <tbody>
                {
                    visibleArticle.length <= 0 ?
                        <tr className='bg-orange-500/10 text-neutral-content'>
                            <td colSpan="4">
                                <svg
                                    className='mx-auto my-4'
                                    width="220" height="220" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <g fill="none" stroke="#3c5bcb" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                        <circle cx="12" cy="4.5" r="2.5" />
                                        <path d="M5 6.5 C3.5 7.5 3.5 9 5 10" />
                                        <path d="M19 6.5 C20.5 7.5 20.5 9 19 10" />
                                        <path d="M7 10.5 C8.5 9 15.5 9 17 10.5" />
                                        <rect x="4" y="11" width="16" height="8" rx="1.8" />
                                        <line x1="8" y1="11" x2="8" y2="19" />
                                        <line x1="12" y1="11" x2="12" y2="19" />
                                        <line x1="16" y1="11" x2="16" y2="19" />
                                    </g>
                                </svg>

                                <span className='mx-auto block w-max font-medium bg-neutral text-neutral-content p-2 rounded-md'>Aucun article trouvé</span>

                            </td>
                        </tr>
                        :
                        visibleArticle.map(article => (
                            <tr key={article.id}>
                                <td>{article.id}</td>
                                <td className='font-medium'>
                                    <input type="text" value={article.title}
                                        className=''
                                        onChange={(e) => handleTitleChange(article.id, e.target.value)}
                                        onMouseOver={(e) => e.target.className = 'input input-bordered w-full max-w-xs'}
                                        onMouseOut={(e) => e.target.className = 'input input-ghost w-full max-w-xs'}
                                    />
                                </td>
                                <td>{article.status ? '🟢' : '🔴'}</td>
                                <td>
                                    <NavLink to={`/single/${article.id}`} className='btn btn-sm btn-primary gap-2'>
                                        <svg xmlns="http://www.w3.org/2000/svg" height="17px" viewBox="0 -960 960 960" width="17px" fill="#e3e3e3"><path d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h357l-80 80H200v560h560v-278l80-80v358q0 33-23.5 56.5T760-120H200Zm280-360ZM360-360v-170l367-367q12-12 27-18t30-6q16 0 30.5 6t26.5 18l56 57q11 12 17 26.5t6 29.5q0 15-5.5 29.5T897-728L530-360H360Zm481-424-56-56 56 56ZM440-440h56l232-232-28-28-29-28-231 231v57Zm260-260-29-28 29 28 28 28-28-28Z" /></svg>
                                        Modifier
                                    </NavLink>
                                </td>
                            </tr>
                        ))
                }

            </tbody>
        </table>
        <div className='flex justify-end mt-5'>
            <button className="btn btn-primary" onClick={handleMore} disabled={isLoadingMore}>
                {isLoadingMore
                    ? <span className="loading loading-spinner loading-sm" />
                    : 'Page Suivante'}
            </button>
        </div>
    </div>
}
