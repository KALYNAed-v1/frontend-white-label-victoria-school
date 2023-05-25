import { lazy } from 'react'

const StudentDashboard = lazy(() => import('../../../views/student/dashboard'))

const DashboardRoutes = [
  {
    path: '/dashboard',
    element: <StudentDashboard />
  }
]

export default DashboardRoutes
