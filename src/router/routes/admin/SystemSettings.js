import { lazy } from 'react'

const AdminSystemSettings = lazy(() => import('../../../views/admin/system-settings'))

const SystemSettingsRoutes = [
  {
    path: '/system-settings',
    element: <AdminSystemSettings />
  }
]

export default SystemSettingsRoutes
