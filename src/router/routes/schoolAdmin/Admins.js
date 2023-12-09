import { lazy } from 'react'

const SchoolAdminAdmins = lazy(() => import('../../../views/schoolAdmin/admins'))
const SchoolAdminAdminsDetail = lazy(() => import('../../../views/schoolAdmin/admins/view'))

const AdminsRoutes = [
  {
    path: '/users/admins',
    element: <SchoolAdminAdmins />,
    permission: 'schoolAdmin:admins'
  },
  {
    path: '/users/admins/:id',
    element: <SchoolAdminAdminsDetail />,
    permission: 'schoolAdmin:admins'
  }
]

export default AdminsRoutes
