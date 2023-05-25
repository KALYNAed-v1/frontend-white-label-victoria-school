import { lazy } from 'react'

const ADminStudents = lazy(() => import('../../../views/admin/students'))
const ADminStudentsDetail = lazy(() => import('../../../views/admin/students/view'))

const StudentsRoutes = [
  {
    path: '/users/students',
    element: <ADminStudents />
  },
  {
    path: '/users/students/:id',
    element: <ADminStudentsDetail />
  }
]

export default StudentsRoutes
