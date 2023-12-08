import { lazy } from 'react'

const SchoolSchedule = lazy(() => import('../../../views/schoolAdmin/schedule'))

const ScheduleRoutes = [
  {
    path: '/schedule',
    element: <SchoolSchedule />,
    permission: 'schoolAdmin:schedule'
  }
]

export default ScheduleRoutes
