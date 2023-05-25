import { lazy } from 'react'

const SchoolAdminSettings = lazy(() => import('../../../views/schoolAdmin/settings'))

const SettingsRoutes = [
  {
    path: '/settings',
    element: <SchoolAdminSettings />
  }
]

export default SettingsRoutes
