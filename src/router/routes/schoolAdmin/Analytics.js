import { lazy } from 'react'

const Analytics = lazy(() => import('../../../views/schoolAdmin/analytics'))

const AnalyticsRoutes = [
  {
    path: '/analytics',
    element: <Analytics />,
    permission: 'schoolAdmin:analytics'
  }
]

export default AnalyticsRoutes
