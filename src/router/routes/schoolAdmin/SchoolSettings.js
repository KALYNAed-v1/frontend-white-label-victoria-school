import { lazy } from 'react'

const SchoolSettings = lazy(() => import('../../../views/schoolAdmin/schoolSettings'))
const SettingsPaymentFondyCheck = lazy(() => import('../../../views/schoolAdmin/schoolSettings/payment/fondy'))
const SettingsPaymentWayforpayCheck = lazy(() => import('../../../views/schoolAdmin/schoolSettings/payment/wayforpay'))

const SchoolSettingsRoutes = [
  {
    path: '/school-settings',
    element: <SchoolSettings />,
    permission: 'schoolAdmin:schoolSettings'
  },
  {
    path: '/school-settings/payment/fondy/:orderId',
    element: <SettingsPaymentFondyCheck />
  },
  {
    path: '/school-settings/payment/wayforpay/:orderId',
    element: <SettingsPaymentWayforpayCheck />
  }
]

export default SchoolSettingsRoutes
