import { PieChart } from 'react-feather'

export default [
  {
    id: 'analytics',
    title: 'Аналітика',
    icon: <PieChart size={20} />,
    navLink: '/analytics',
    permission: 'schoolAdmin:analytics',
    subscriptionExpiredDisable: true
  }
]