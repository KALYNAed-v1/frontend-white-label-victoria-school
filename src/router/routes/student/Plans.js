import { lazy } from 'react'

const StudentPlans = lazy(() => import('../../../views/student/plans'))

const PlansRoutes = [
  {
    path: '/plans',
    element: <StudentPlans />
  },
]

export default PlansRoutes
