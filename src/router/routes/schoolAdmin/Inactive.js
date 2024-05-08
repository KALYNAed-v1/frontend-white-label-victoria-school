import { lazy } from 'react'

const Inactive = lazy(() => import('../../../views/schoolAdmin/inactive'))

const InactiveRoutes = [
  {
    path: '/inactive',
    element: <Inactive />,
    meta: {
      layout: 'blank'
    }
  }
]

export default InactiveRoutes