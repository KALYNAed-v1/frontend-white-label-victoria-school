import { lazy } from 'react'

const TeacherSettings = lazy(() => import('../../../views/teacher/settings'))

const SettingsRoutes = [
  {
    path: '/settings',
    element: <TeacherSettings />
  }
]

export default SettingsRoutes
