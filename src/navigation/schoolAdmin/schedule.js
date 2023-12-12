import { Calendar, Circle } from 'react-feather'

export default [
  {
    id: 'schedule',
    title: 'Розклад занять',
    icon: <Calendar size={20} />,
    navLink: '/schedule',
    permission: 'schoolAdmin:schedule',
    subscriptionExpiredDisable: true
  }
]