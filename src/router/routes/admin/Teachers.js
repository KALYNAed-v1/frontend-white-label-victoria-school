import { lazy } from 'react'

const AdminTeachers = lazy(() => import('../../../views/admin/teachers'))
const AdminTeachersDetail = lazy(() => import('../../../views/admin/teachers/view'))

const TeachersRoutes = [
  {
    path: '/users/teachers',
    element: <AdminTeachers />
  },
  {
    path: '/users/teachers/:id',
    element: <AdminTeachersDetail />
  }
]

export default TeachersRoutes
