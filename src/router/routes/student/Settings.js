import { lazy } from 'react'

const StudentSettings = lazy(() => import('../../../views/student/settings'))

const SettingsRoutes = [
  {
    path: '/settings',
    element: <StudentSettings />
  }
]

export default SettingsRoutes
