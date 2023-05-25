import { lazy } from 'react'

const StudentClasses = lazy(() => import('../../../views/student/classes'))
const StudentClassesDetail = lazy(() => import('../../../views/student/classes/view'))

const AdminsRoutes = [
  {
    path: '/classes',
    element: <StudentClasses />
  },
  {
    path: '/classes/:id',
    element: <StudentClassesDetail />
  }
]

export default AdminsRoutes
