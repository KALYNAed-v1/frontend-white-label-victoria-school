import { lazy } from 'react'

const AdminDashboard = lazy(() => import('../../../views/admin/dashboard'))

const DashboardRoutes = [
  {
    path: '/dashboard',
    element: <AdminDashboard />
  }
]

export default DashboardRoutes
