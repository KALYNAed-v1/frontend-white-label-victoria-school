import { lazy } from 'react'

const SchoolAdminTeachers = lazy(() => import('../../../views/schoolAdmin/teachers'))
const SchoolAdminTeachersDetail = lazy(() => import('../../../views/schoolAdmin/teachers/view'))

const TeachersRoutes = [
  {
    path: '/users/teachers',
    element: <SchoolAdminTeachers />,
    permission: 'schoolAdmin:teachers'
  },
  {
    path: '/users/teachers/:id',
    element: <SchoolAdminTeachersDetail />,
    permission: 'schoolAdmin:teachers'
  }
]

export default TeachersRoutes
