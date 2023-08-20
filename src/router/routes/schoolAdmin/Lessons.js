import { lazy } from 'react'

const LessonsStudents = lazy(() => import('../../../views/schoolAdmin/lessons/students'))
const LessonsTeachers = lazy(() => import('../../../views/schoolAdmin/lessons/teachers'))
const LessonsGroups = lazy(() => import('../../../views/schoolAdmin/lessons/groups'))

const LessonsRoutes = [
  {
    path: '/lessons/students',
    element: <LessonsStudents />
  },
  {
    path: '/lessons/teachers',
    element: <LessonsTeachers />
  },
  {
    path: '/lessons/groups',
    element: <LessonsGroups />
  }
]

export default LessonsRoutes
