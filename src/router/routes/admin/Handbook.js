import { lazy } from 'react'

const HandbookList = lazy(() => import('../../../views/admin/handbook/list'))
const HandbookCreate = lazy(() => import('../../../views/admin/handbook/create'))
const HandbookEdit = lazy(() => import('../../../views/admin/handbook/edit'))

const HandbookRoutes = [
  {
    path: '/handbook',
    element: <HandbookList />
  },
  {
    path: '/handbook/create',
    element: <HandbookCreate />
  },
  {
    path: '/handbook/edit/:id',
    element: <HandbookEdit />
  },
]

export default HandbookRoutes
