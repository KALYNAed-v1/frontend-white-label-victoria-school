import { lazy } from 'react'

const Analytics = lazy(() => import('../../../views/admin/analytics'))

const AnalyticsRoutes = [
  {
    path: '/analytics',
    element: <Analytics />
  }
]

export default AnalyticsRoutes
