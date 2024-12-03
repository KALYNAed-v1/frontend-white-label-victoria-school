import { Grid } from 'react-feather'

export default [
  {
    id: 'allClasses',
    title: 'Всі класи школи',
    icon: <Grid size={20} />,
    navLink: '/all-classes',
    permission: 'schoolAdmin:lessons',
    subscriptionExpiredDisable: true
  }
]