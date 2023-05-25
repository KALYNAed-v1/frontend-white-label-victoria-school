import { lazy } from 'react'

const AdminSchools = lazy(() => import('../../../views/admin/schools'))
const AdminSchoolsDetail = lazy(() => import('../../../views/admin/schools/view'))

const SchoolsRoutes = [
  {
    path: '/schools',
    element: <AdminSchools />
  },
  {
    path: '/schools/:id',
    element: <AdminSchoolsDetail />
  }
]

export default SchoolsRoutes
