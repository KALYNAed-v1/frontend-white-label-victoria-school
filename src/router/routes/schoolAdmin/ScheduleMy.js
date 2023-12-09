import { lazy } from 'react'

const SchoolAdminSchedule = lazy(() => import('../../../views/schoolAdmin/scheduleMy'))

const SchoolAdminScheduleRoutes = [
  {
    path: '/schedule-my',
    element: <SchoolAdminSchedule />,
    permission: 'schoolAdmin:teacher'
  }
]

export default SchoolAdminScheduleRoutes