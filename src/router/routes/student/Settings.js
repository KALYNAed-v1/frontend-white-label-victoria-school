import { lazy } from 'react'

const StudentSettings = lazy(() => import('../../../views/student/settings'))
const SettingsPaymentFondyCheck = lazy(() => import('../../../views/student/settings/payment/fondy'))
const SettingsPaymentWayforpayCheck = lazy(() => import('../../../views/student/settings/payment/wayforpay'))

const SettingsRoutes = [
  {
    path: '/settings',
    element: <StudentSettings />
  },
  {
    path: '/settings/payment/fondy/:orderId',
    element: <SettingsPaymentFondyCheck />
  },
  {
    path: '/settings/payment/wayforpay/:orderId',
    element: <SettingsPaymentWayforpayCheck />
  }
]

export default SettingsRoutes
