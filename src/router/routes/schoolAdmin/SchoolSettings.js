import { lazy } from 'react'

const SchoolSettings = lazy(() => import('../../../views/schoolAdmin/schoolSettings'))

const SchoolSettingsRoutes = [
  {
    path: '/school-settings',
    element: <SchoolSettings />,
    permission: 'schoolAdmin:schoolSettings'
  }
]

export default SchoolSettingsRoutes
