import { lazy } from 'react'

const TeacherCourses = lazy(() => import('../../../views/teacher/courses/list'))
const TeacherCoursesDetail = lazy(() => import('../../../views/teacher/courses/detail'))
const TeacherCoursesLessonDetail = lazy(() => import('../../../views/teacher/courses/lessons'))

const CoursesRoutes = [
  {
    path: '/courses',
    element: <TeacherCourses />
  },
  {
    path: '/courses/:id',
    element: <TeacherCoursesDetail />
  },
  {
    path: '/courses/:courseId/lessons/:id',
    element: <TeacherCoursesLessonDetail />
  }
]

export default CoursesRoutes
