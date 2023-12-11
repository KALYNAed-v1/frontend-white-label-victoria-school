import { lazy } from 'react'

const SchoolSettings = lazy(() => import('../../../views/schoolAdmin/schoolSettings'))
const SettingsPaymentFondyCheck = lazy(() => import('../../../views/schoolAdmin/schoolSettings/payment/fondy'))

const SchoolSettingsRoutes = [
  {
    path: '/school-settings',
    element: <SchoolSettings />,
    permission: 'schoolAdmin:schoolSettings'
  },
  {
    path: '/school-settings/payment/fondy/:orderId',
    element: <SettingsPaymentFondyCheck />
  }
]

export default SchoolSettingsRoutes
