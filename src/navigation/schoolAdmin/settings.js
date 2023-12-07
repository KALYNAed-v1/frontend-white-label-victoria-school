import { Settings } from 'react-feather'

export default [
  {
    id: 'school-settings',
    title: 'Налаштування',
    icon: <Settings size={20} />,
    navLink: '/school-settings',
    permission: 'schoolAdmin:schoolSettings'
  }
]