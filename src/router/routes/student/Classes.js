import { lazy } from 'react'

const StudentClasses = lazy(() => import('../../../views/student/classes/list'))
const StudentClassesDetail = lazy(() => import('../../../views/student/classes/detail'))
const StudentClassesHomeworkDetail = lazy(() => import('../../../views/student/classes/homework'))

const ClassesRoutes = [
  {
    path: '/classes',
    element: <StudentClasses />
  },
  {
    path: '/classes/:id',
    element: <StudentClassesDetail />
  },
  {
    path: '/classes/:classId/homework/:homeworkId',
    element: <StudentClassesHomeworkDetail />,
  }
]

export default ClassesRoutes
