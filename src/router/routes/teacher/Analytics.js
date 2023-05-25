import { lazy } from 'react'

const Analytics = lazy(() => import('../../../views/teacher/analytics'))

const AnalyticsRoutes = [
  {
    path: '/analytics',
    element: <Analytics />
  }
]

export default AnalyticsRoutes
