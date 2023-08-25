import { lazy } from 'react'

const LessonsStudents = lazy(() => import('../../../views/schoolAdmin/lessons/students'))
const LessonsStudentsDetail = lazy(() => import('../../../views/schoolAdmin/lessons/students/detail'))
const LessonsTeachers = lazy(() => import('../../../views/schoolAdmin/lessons/teachers'))
const LessonsTeachersDetail = lazy(() => import('../../../views/schoolAdmin/lessons/teachers/detail'))
const LessonsGroups = lazy(() => import('../../../views/schoolAdmin/lessons/groups'))
const LessonsGroupsDetail = lazy(() => import('../../../views/schoolAdmin/lessons/groups/detail'))

const LessonsRoutes = [
  {
    path: '/lessons/students',
    element: <LessonsStudents />
  },
  {
    path: '/lessons/students/:id',
    element: <LessonsStudentsDetail />
  },
  {
    path: '/lessons/teachers',
    element: <LessonsTeachers />
  },
  {
    path: '/lessons/teachers/:id',
    element: <LessonsTeachersDetail />
  },
  {
    path: '/lessons/groups',
    element: <LessonsGroups />
  },
  {
    path: '/lessons/groups/:id',
    element: <LessonsGroupsDetail />
  }
]

export default LessonsRoutes
