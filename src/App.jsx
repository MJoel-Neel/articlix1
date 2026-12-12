import {
  createBrowserRouter, RouterProvider,
  Outlet, NavLink, useRouteError
} from 'react-router-dom'
import './App.css'
import { Single } from './pages/Single'
import { Article } from './pages/Article'

// npm install @tanstack/react-query
/*
React Query simplifie les appels API.

- useQuery : récupérer des données (GET) avec cache automatique.
- useMutation : modifier des données (POST/PUT/DELETE).
- Gère loading, error et data sans useEffect + useState.
- Le cache peut être rafraîchi avec :
  queryClient.invalidateQueries(['users']);

Idéal pour gérer les données venant du serveur.
*/

const router = createBrowserRouter([

  {
    path: '/',
    element: <Root />,
    HydrateFallback: Loading,
    errorElement: <PageError />,
    children: [
      {
        path: '',
        loader: () => fetch('/src/pages/data.json'),
        element: <Article />
      },
      {
        path: 'single/:id',
        element: <Single />
      }
    ]
  }
])


function Root() {
  return <div className='h-screen w-screen p-2' >
    <nav className='shadow-xs shadow-primary/30 pb-4 pl-5 w-full mb-10 block'>
      <NavLink to="/" className='text-xl font-bold text-primary'>Articlix</NavLink>
    </nav>

    <Outlet />
  </div>
}

function App() {
  return <RouterProvider router={router} />
}

function Loading() {
  return (
    <div className="flex justify-center flex-col items-center h-screen">
      <div className="flex w-52 flex-col gap-4">
        <div className="skeleton h-32 w-full"></div>
        <div className="skeleton h-4 w-28"></div>
        <div className="skeleton h-4 w-full"></div>
        <div className="skeleton h-4 w-full"></div>
      </div>
      <span className="block loading loading-spinner loading-lg text-primary" />
    </div>
  )
}


function PageError() {
  const error = useRouteError()
  console.log(error)
  return <div className="justify-center w-2/3 m-auto my-4 alert alert-info text-md text-primary-content">
    <h1>Une erreur est survenue</h1>
    <p>
      {error?.error?.toString() ?? error?.toString()}
    </p>
  </div>
}

export default App
