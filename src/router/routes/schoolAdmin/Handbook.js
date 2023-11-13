import { lazy } from 'react'

const HandbookList = lazy(() => import('../../../views/schoolAdmin/handbook/list'))
const HandbookView = lazy(() => import('../../../views/schoolAdmin/handbook/view'))

const HandbookRoutes = [
  {
    path: '/handbook',
    element: <HandbookList />
  },
  {
    path: '/handbook/:id',
    element: <HandbookView />
  },
]

export default HandbookRoutes
