import { lazy } from 'react'

const SchoolAdminClasses = lazy(() => import('../../../views/schoolAdmin/classes/list'))
const SchoolAdminClassesDetail = lazy(() => import('../../../views/schoolAdmin/classes/detail'))
const SchoolAdminClassesHomeworkDetail = lazy(() => import('../../../views/schoolAdmin/classes/homework'))

const ClassesRoutes = [
  {
    path: '/classes',
    element: <SchoolAdminClasses />,
    permission: 'schoolAdmin:teacher'
  },
  {
    path: '/classes/:id',
    element: <SchoolAdminClassesDetail />,
    permission: 'schoolAdmin:teacher'
  },
  {
    path: '/classes/:classId/homework/:homeworkId',
    element: <SchoolAdminClassesHomeworkDetail />,
    permission: 'schoolAdmin:teacher'
  }
]

export default ClassesRoutes
