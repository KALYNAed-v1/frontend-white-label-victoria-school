import { lazy } from 'react'

const TeacherClasses = lazy(() => import('../../../views/teacher/classes/list'))
const TeacherClassesDetail = lazy(() => import('../../../views/teacher/classes/detail'))
const TeacherClassesHomeworkDetail = lazy(() => import('../../../views/teacher/classes/homework'))


const ClassesRoutes = [
  {
    path: '/classes',
    element: <TeacherClasses />
  },
  {
    path: '/classes/:id',
    element: <TeacherClassesDetail />
  },
  {
    path: '/classes/:classId/homework/:homeworkId',
    element: <TeacherClassesHomeworkDetail />
  }
]

export default ClassesRoutes
