import { lazy } from 'react'

const AdminPayments = lazy(() => import('../../../views/admin/payments'))
//const AdminAdminsDetail = lazy(() => import('../../../views/admin/admins/view'))

const PaymentsRoutes = [
  {
    path: '/payments',
    element: <AdminPayments />
  }
  // {
  //   path: '/users/admins/:id',
  //   element: <AdminAdminsDetail />
  // }
]

export default PaymentsRoutes
