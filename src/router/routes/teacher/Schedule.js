import { lazy } from 'react'

const TeacherSchedule = lazy(() => import('../../../views/teacher/schedule'))

const TeacherScheduleRoutes = [
  {
    path: '/schedule',
    element: <TeacherSchedule />
  }
]

export default TeacherScheduleRoutes