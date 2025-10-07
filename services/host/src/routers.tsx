import { createBrowserRouter, redirect } from 'react-router'
// @ts-ignore
import shopRoutes from 'shop/routers'
// @ts-ignore
import adminRoutes from 'admin/routers'

import App from '@/App'
export const ROUTES = {
  ROOT: '/',
  HOME: '/home',
  TEST: '/test'
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [...shopRoutes, ...adminRoutes]
  }
])
