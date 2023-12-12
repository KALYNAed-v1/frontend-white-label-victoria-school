import { lazy } from 'react'

const SubscriptionExpired = lazy(() => import('../../../views/teacher/subscription-expired'))

const SubscriptionExpiredRoutes = [
  {
    path: '/subscription-expired',
    element: <SubscriptionExpired />,
    meta: {
      layout: 'blank'
    }
  }
]

export default SubscriptionExpiredRoutes