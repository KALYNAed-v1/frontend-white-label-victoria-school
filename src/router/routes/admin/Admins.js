import { lazy } from 'react'

const AdminAdmins = lazy(() => import('../../../views/admin/admins'))
const AdminAdminsDetail = lazy(() => import('../../../views/admin/admins/view'))

const AdminsRoutes = [
  {
    path: '/users/admins',
    element: <AdminAdmins />
  },
  {
    path: '/users/admins/:id',
    element: <AdminAdminsDetail />
  }
]

export default AdminsRoutes
