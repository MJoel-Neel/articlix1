import { useParams, useNavigate, Link, NavLink } from 'react-router-dom'
import { useState, useEffect } from 'react'

export function Single() {
    const [items, setItems] = useState(null)
    const navigate = useNavigate()
    const [isSaving, setIsSaving] = useState(false)

    const { id } = useParams()
    const [item, setItem] = useState({
        title: '',
        id: id ?? 0,
        body: '',
        status: true
    })
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        fetch(`/src/pages/data.json`)
            .then(res => { if (!res.ok) throw new Error('Network error'); return res.json() })
            .then(data => { setItems(data); setIsLoading(false) })
            .catch(err => navigate('/', { state: { error: err.message } }))
    }, [id, navigate])


    useEffect(() => {
        setItem(items?.filter((post) => post.id == id)[0])
    }, [id, items])
    const handleContentFieldValue = (value) => {
        setItem(prev => {
            return { ...prev, body: value }
        })
    }
    const handlePublishedCheckbox = (value) => {
        setItem(prev => {
            return { ...prev, status: value }
        })
    }
    const handleTitleFieldValue = (value) => {
        setItem(prev => {
            return { ...prev, title: value }
        })
    }

    const handleClick = () => {
        setIsSaving(true)
        setTimeout(() => {
            setIsSaving(false)
            navigate("/", { state: { error: 'Désolé, je ne peux modifier un fichier JSON depuis le côté client' } })
        }, 1000)
    }

    if (isLoading) return (
        <div className="flex justify-center mt-20">
            <span className="loading loading-spinner loading-lg text-primary" />
        </div>
    )

    return <div className='p-3 mt-10 bg-gray-100/10 w-full  m-auto rounded-xl p-5 text-neutral-content pt-5 md:pl-10 md:w-3/5'>
        <h1 className='text-xl font-bold pb-3'>Editer "Article de test"</h1>
        <NavLink to='/' className='btn btn-ghost'>Retour aux articles</NavLink>

        <div className='flex flex-col md:flex-row gap-5 mt-5 justify-between'>
            <div className='my-4 w-full max-w-xs min-w-100 grid grid-row-2 md:w-8/10'>
                <label className='font-bold text-lg mb-2' htmlFor="title">Title</label>
                <input type="text" id='title'
                    className='input rounded-lg font-medium 
             md:pl-10 pl-5 focus:outline-primary md:w-3/2'
                    value={item?.title || ''}
                    onChange={(e) => handleTitleFieldValue(e.target.value)} />
            </div>
            <div className='my-4 w-full max-w-xs md:w-2/10'>
                <label className='font-bold text-lg mb-2' htmlFor="post">Publié : </label>
                <input type="checkbox" id='post'
                    className='checkbox checkbox-primary '
                    checked={item?.status || false}
                    onChange={(e) => handlePublishedCheckbox(e.target.checked)}
                />
            </div>
        </div>
        <div className='my-5'>
            <label className='font-bold text-lg mb-2' htmlFor="content">Content</label>
            <textarea id='content'
                className='textarea rounded-lg w-full h-40 p-4 font-medium block focus:outline-primary'
                value={item?.body || ''}
                onChange={(e) => handleContentFieldValue(e.target.value)}></textarea>
        </div>
        <button className="btn btn-primary" onClick={handleClick} disabled={isSaving}>
            {isSaving
                ? <><span className="loading loading-spinner loading-sm" /> Enregistrement...</>
                : 'Enregistrer'}
        </button>
    </div>
}
