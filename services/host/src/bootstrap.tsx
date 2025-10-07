import { createRoot } from 'react-dom/client'
import './index.module.scss'

import { RouterProvider } from 'react-router-dom'
import { router } from './routers'
import { StrictMode } from 'react'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
