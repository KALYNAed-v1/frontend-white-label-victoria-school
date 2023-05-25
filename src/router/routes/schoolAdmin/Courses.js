import { lazy } from 'react'

const SchoolAdminCourses = lazy(() => import('../../../views/schoolAdmin/courses/list'))
const SchoolAdminCoursesDetail = lazy(() => import('../../../views/schoolAdmin/courses/detail'))
const SchoolAdminCoursesLessonDetail = lazy(() => import('../../../views/schoolAdmin/courses/lessons'))

const CoursesRoutes = [
  {
    path: '/courses',
    element: <SchoolAdminCourses />
  },
  {
    path: '/courses/:id',
    element: <SchoolAdminCoursesDetail />
  },
  {
    path: '/courses/:courseId/lessons/:id',
    element: <SchoolAdminCoursesLessonDetail />
  }
]

export default CoursesRoutes
