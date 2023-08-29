import { lazy } from 'react'

const StudentSchedule = lazy(() => import('../../../views/student/schedule'))

const StudentScheduleRoutes = [
  {
    path: '/schedule',
    element: <StudentSchedule />
  }
]

export default StudentScheduleRoutes