import { lazy } from 'react'

const StudentSettings = lazy(() => import('../../../views/student/settings'))
const SettingsPaymentFondyCheck = lazy(() => import('../../../views/student/settings/payment/fondy'))

const SettingsRoutes = [
  {
    path: '/settings',
    element: <StudentSettings />
  },
  {
    path: '/settings/payment/fondy/:orderId',
    element: <SettingsPaymentFondyCheck />
  }
]

export default SettingsRoutes
