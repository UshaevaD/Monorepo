import { adminRoutes, shopRoutes, UserCard } from '@packages/shared'
import { Link, Outlet } from 'react-router-dom'
// import { UserCard } from '@packages/shared'

function App() {
  return (
    <main data-testid={'AppTestId'}>
      <h1>Shop Module</h1>
      <UserCard name="Bill Willow" />

      {/* <Link to={shopRoutes.main}>Main</Link> */}

      <Outlet />
    </main>
  )
}

export default App
