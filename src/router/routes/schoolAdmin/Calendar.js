import { lazy } from 'react'

const SchoolCalendar = lazy(() => import('../../../views/schoolAdmin/calendar'))

const CalendarRoutes = [
  {
    path: '/calendar',
    element: <SchoolCalendar />
  }
]

export default CalendarRoutes
