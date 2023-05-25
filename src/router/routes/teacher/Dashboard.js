import { lazy } from 'react'

const TeacherDashboard = lazy(() => import('../../../views/teacher/dashboard'))

const DashboardRoutes = [
  {
    path: '/dashboard',
    element: <TeacherDashboard />
  }
]

export default DashboardRoutes
