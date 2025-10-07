import { shopRoutes } from '@packages/shared'
import { Link } from 'react-router-dom'
import { Test as Testing } from '@/components/Test/Test'
// import { useEffect, useState } from 'react'

interface User {
  id: number
  name: string
  username: string
  email: string
  address: {
    street: string
    suite: string
    city: string
    zipcode: string
    geo: {
      lat: string
      lng: string
    }
  }
  phone: string
  website: string
  company: {
    name: string
    catchPhrase: string
    bs: string
  }
}

const Shop = () => {
  // const [users, setUsers] = useState<User[]>([])

  // useEffect(() => {
  //   setTimeout(() => {
  //     console.log('aaa')
  //     fetch('https://jsonplaceholder.typicode.com/users')
  //       .then((response) => response.json())
  //       .then((json) => setUsers(json))
  //   }, 10000)
  // }, [])

  return (
    <>
      <h1>Shop Page</h1>
      <Link to={shopRoutes.second}>to second shop page</Link>
      {/* <ul>
        {users.map((user) => (
          <div>{user.name}</div>
        ))}
      </ul> */}
      <Testing />
    </>
  )
}

export const Component = Shop
