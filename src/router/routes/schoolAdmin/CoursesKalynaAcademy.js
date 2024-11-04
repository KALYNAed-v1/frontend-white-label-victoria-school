import { lazy } from 'react'

const SchoolAdminCourses = lazy(() => import('../../../views/schoolAdmin/kalynaAcademy/list'))

const CoursesRoutes = [
  {
    path: '/kalynaAcademy',
    element: <SchoolAdminCourses />,
    permission: 'schoolAdmin:courses'
  },
]

export default CoursesRoutes
