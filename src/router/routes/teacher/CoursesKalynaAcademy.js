import { lazy } from 'react'

const TeacherCourses = lazy(() => import('../../../views/teacher/kalynaAcademy/list'))

const CoursesRoutes = [
  {
    path: '/kalynaAcademy',
    element: <TeacherCourses />
  }
]

export default CoursesRoutes
