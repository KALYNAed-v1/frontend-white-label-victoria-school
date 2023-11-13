import { lazy } from 'react'

const HandbookList = lazy(() => import('../../../views/admin/handbook/list'))
const HandbookCreate = lazy(() => import('../../../views/admin/handbook/create'))

const HandbookRoutes = [
  {
    path: '/handbook',
    element: <HandbookList />
  },
  {
    path: '/handbook/create',
    element: <HandbookCreate />
  },
]

export default HandbookRoutes
