import { lazy } from 'react'

const Notifications = lazy(() => import('../../../views/student/notifications'))
//const NotificationsDetail = lazy(() => import('../../../views/student/notifications/view'))

const NotificationsRoutes = [
  {
    path: '/notifications',
    element: <Notifications />
  }
  // {
  //   path: '/notifications/:id',
  //   element: <NotificationsDetail />
  // }
]

export default NotificationsRoutes
