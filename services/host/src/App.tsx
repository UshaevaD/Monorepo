import { adminRoutes, shopRoutes } from '@packages/shared'
import React, { Suspense } from 'react'
import { Link, Outlet } from 'react-router-dom'
// import ErrorBoundary from './ErrorBoundary'
//@ts-ignore
// import Test from 'shop/Test'
// const RemoteApp = React.lazy(() => import('shop/Test'))
//@ts-ignore
// const RemoteApp = React.lazy(() => import('app2/App'))
// const BuggyComponent = () => {
//   // Simulate an error
//   // throw new Error('I crashed!');
//   return <div>This is a potentially buggy component.</div>
// }

// const RemoteApp = React.lazy(() =>
//   //@ts-ignore
//   import('app2/App').catch((error) => {
//     return { default: () => <>Component unavailable!</> }
//   })
// )

function App() {
  return (
    <main data-testid={'AppTestId'}>
      <h1>Host</h1>

      <Link to={adminRoutes.about}>ABOUT</Link>
      <br />
      <Link to={shopRoutes.main}>SHOP</Link>
      <Outlet />
    </main>
  )
}

export default App
