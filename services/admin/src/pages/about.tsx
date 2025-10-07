import { ROUTES } from '@/routers'
import { Link } from 'react-router-dom'
import avatar from '@/assets/avatar.png'
import Nature from '@/assets/nature.svg'

const About = () => {
  return (
    <>
      ISDESKTOP
      <h1>About page</h1>
      <div>
        <img src={avatar} width={100} height={100} />
      </div>
      <div>{process.env.API_URL}</div>
      <div>
        <Nature width={50} height={50} fill="gray" />
      </div>
      {/* <Link to={ROUTES.TEST}>to Test</Link> */}
    </>
  )
}

export const Component = About
