import { createBrowserRouter, redirect } from 'react-router'
import App from '@/App'
import { Suspense } from 'react'
import { UserCard } from '@packages/shared'
// export const ROUTES = {
//   ROOT: '/shop',
//   SHOP: '/shop'
// }

const routes = [
  {
    // path: '/shop',
    element: <App />,
    children: [
      {
        path: '/',
        loader: () => redirect('/shop/home')
      },
      {
        path: '/shop/home',
        lazy: () => import('@/pages/shop')
      },
      {
        path: '/shop/second',
        element: (
          <Suspense fallback={'Loading...'}>
            <div>
              <h1>Second shop page</h1>
              <UserCard name="Peter Petegru" />
            </div>
          </Suspense>
        )
      }
    ]
  }
]

export const router = createBrowserRouter(routes)

export default routes
