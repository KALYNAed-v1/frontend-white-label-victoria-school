import { FileText } from 'react-feather'

export default [
  {
    id: 'courses',
    title: 'Матеріали',
    icon: <FileText size={20} />,
    navLink: '/courses',
    permission: 'schoolAdmin:courses',
    subscriptionExpiredDisable: true
  }
]