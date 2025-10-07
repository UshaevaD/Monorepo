import { createBrowserRouter, redirect } from 'react-router'
import App from '@/App'
import { Suspense } from 'react'
export const ROUTES = {
  ROOT: '/',
  ABOUT: '/about'
}

const routes = [
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '/admin',
        loader: () => redirect('/')
      },
      {
        path: '/admin/about',
        lazy: () => import('@/pages/about')
      }
    ]
  }
]

export const router = createBrowserRouter(routes)

export default routes
