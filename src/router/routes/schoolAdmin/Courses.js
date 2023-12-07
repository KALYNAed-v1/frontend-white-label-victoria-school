import { lazy } from 'react'

const SchoolAdminCourses = lazy(() => import('../../../views/schoolAdmin/courses/list'))
const SchoolAdminCoursesDetail = lazy(() => import('../../../views/schoolAdmin/courses/detail'))
const SchoolAdminCoursesLessonDetail = lazy(() => import('../../../views/schoolAdmin/courses/lessons'))

const CoursesRoutes = [
  {
    path: '/courses',
    element: <SchoolAdminCourses />,
    permission: 'schoolAdmin:courses'
  },
  {
    path: '/courses/:id',
    element: <SchoolAdminCoursesDetail />,
    permission: 'schoolAdmin:courses'
  },
  {
    path: '/courses/:courseId/lessons/:id',
    element: <SchoolAdminCoursesLessonDetail />,
    permission: 'schoolAdmin:courses'
  }
]

export default CoursesRoutes
