import { lazy } from 'react'

const SchoolAdminAdmins = lazy(() => import('../../../views/schoolAdmin/admins'))
const SchoolAdminAdminsDetail = lazy(() => import('../../../views/schoolAdmin/admins/view'))

const AdminsRoutes = [
  {
    path: '/users/admins',
    element: <SchoolAdminAdmins />
  },
  {
    path: '/users/admins/:id',
    element: <SchoolAdminAdminsDetail />
  }
]

export default AdminsRoutes
