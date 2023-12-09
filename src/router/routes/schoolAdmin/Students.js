import { lazy } from 'react'

const SchoolAdminStudents = lazy(() => import('../../../views/schoolAdmin/students'))
const SchoolAdminStudentsDetail = lazy(() => import('../../../views/schoolAdmin/students/view'))

const StudentsRoutes = [
  {
    path: '/users/students',
    element: <SchoolAdminStudents />,
    permission: 'schoolAdmin:students'
  },
  {
    path: '/users/students/:id',
    element: <SchoolAdminStudentsDetail />,
    permission: 'schoolAdmin:students'
  }
]

export default StudentsRoutes
