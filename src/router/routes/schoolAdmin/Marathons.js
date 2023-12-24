import { lazy } from 'react'

const MarathonsList = lazy(() => import('../../../views/schoolAdmin/marathons/list'))
const MarathonsView = lazy(() => import('../../../views/schoolAdmin/marathons/view'))

const MarathonsRoutes = [
  {
    path: '/marathons',
    element: <MarathonsList />
  },
  {
    path: '/marathons/:id',
    element: <MarathonsView />
  },
]

export default MarathonsRoutes
