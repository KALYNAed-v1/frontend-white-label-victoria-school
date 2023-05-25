import { lazy } from 'react'

const AdminSettings = lazy(() => import('../../../views/admin/settings'))

const SettingsRoutes = [
  {
    path: '/settings',
    element: <AdminSettings />
  }
]

export default SettingsRoutes
