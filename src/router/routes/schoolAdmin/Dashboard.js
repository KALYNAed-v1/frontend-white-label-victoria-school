import { lazy } from 'react'

const SchoolAdminDashboard = lazy(() => import('../../../views/schoolAdmin/dashboard'))

const DashboardRoutes = [
  {
    path: '/dashboard',
    element: <SchoolAdminDashboard />
  }
]

export default DashboardRoutes
