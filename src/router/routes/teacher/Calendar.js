import { lazy } from 'react'

const TeacherCalendar = lazy(() => import('../../../views/teacher/calendar'))

const CalendarRoutes = [
  {
    path: '/calendar',
    element: <TeacherCalendar />
  }
]

export default CalendarRoutes