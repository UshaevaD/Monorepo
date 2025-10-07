import { adminRoutes, UserCard } from '@packages/shared'
import { Link, Outlet } from 'react-router-dom'

function App() {
  return (
    <main>
      <h1>Admin Module</h1>

      <Link to={adminRoutes.about}>to about admin page</Link>

      <UserCard name="Admin user" />
      <Outlet />
    </main>
  )
}

export default App
