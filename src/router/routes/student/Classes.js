import { lazy } from 'react'

const StudentClasses = lazy(() => import('../../../views/student/classes/list'))
const StudentClassesDetail = lazy(() => import('../../../views/student/classes/detail'))

const ClassesRoutes = [
  {
    path: '/classes',
    element: <StudentClasses />
  },
  {
    path: '/classes/:id',
    element: <StudentClassesDetail />
  }
]

export default ClassesRoutes
