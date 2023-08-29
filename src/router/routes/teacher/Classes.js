import { lazy } from 'react'

const TeacherClasses = lazy(() => import('../../../views/teacher/classes/list'))
const TeacherClassesDetail = lazy(() => import('../../../views/teacher/classes/detail'))

const ClassesRoutes = [
  {
    path: '/classes',
    element: <TeacherClasses />
  },
  {
    path: '/classes/:id',
    element: <TeacherClassesDetail />
  }
]

export default ClassesRoutes
