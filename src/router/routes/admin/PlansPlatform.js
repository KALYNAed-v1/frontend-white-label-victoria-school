import { lazy } from 'react'

const AdminPlansPlatform = lazy(() => import('../../../views/admin/plans/platform'))

const PlansPlatformRoutes = [
  {
    path: '/plans/platform',
    element: <AdminPlansPlatform />
  }
]

export default PlansPlatformRoutes
