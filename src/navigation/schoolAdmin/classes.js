import { Users } from 'react-feather'

export default [
  {
    id: 'classes',
    title: 'Мої класи',
    icon: <Users size={20} />,
    navLink: '/classes',
    permission: 'schoolAdmin:teacher'
  }
]