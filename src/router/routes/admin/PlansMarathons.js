import { lazy } from 'react'

const AdminPlansMarathons = lazy(() => import('../../../views/admin/plans/marathons'))

const PlansMarathonsRoutes = [
  {
    path: '/plans/marathons',
    element: <AdminPlansMarathons />
  }
]

export default PlansMarathonsRoutes
