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
    element: <LessonsStudents />,
    permission: 'schoolAdmin:lessons'
  },
  {
    path: '/lessons/students/:id',
    element: <LessonsStudentsDetail />,
    permission: 'schoolAdmin:lessons'
  },
  {
    path: '/lessons/teachers',
    element: <LessonsTeachers />,
    permission: 'schoolAdmin:lessons'
  },
  {
    path: '/lessons/teachers/:id',
    element: <LessonsTeachersDetail />,
    permission: 'schoolAdmin:lessons'
  },
  {
    path: '/lessons/groups',
    element: <LessonsGroups />,
    permission: 'schoolAdmin:lessons'
  },
  {
    path: '/lessons/groups/:id',
    element: <LessonsGroupsDetail />,
    permission: 'schoolAdmin:lessons'
  }
]

export default LessonsRoutes
