import { User } from 'react-feather'

export default [
  {
    id: 'users',
    title: 'Адміністратори',
    icon: <User size={20} />,
    navLink: '/users/admins',
    permission: 'schoolAdmin:admins'
  }
]