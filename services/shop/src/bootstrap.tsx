import { createRoot } from 'react-dom/client'
import './index.module.scss'

import { RouterProvider } from 'react-router-dom'

import { StrictMode } from 'react'
import { router } from './routers'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
