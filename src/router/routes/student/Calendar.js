import { lazy } from 'react'

const StudentCalendar = lazy(() => import('../../../views/student/calendar'))

const CalendarRoutes = [
  {
    path: '/calendar',
    element: <StudentCalendar />
  }
]

export default CalendarRoutes