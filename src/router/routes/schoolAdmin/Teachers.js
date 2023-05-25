import { lazy } from 'react'

const SchoolAdminTeachers = lazy(() => import('../../../views/schoolAdmin/teachers'))
const SchoolAdminTeachersDetail = lazy(() => import('../../../views/schoolAdmin/teachers/view'))

const TeachersRoutes = [
  {
    path: '/users/teachers',
    element: <SchoolAdminTeachers />
  },
  {
    path: '/users/teachers/:id',
    element: <SchoolAdminTeachersDetail />
  }
]

export default TeachersRoutes
