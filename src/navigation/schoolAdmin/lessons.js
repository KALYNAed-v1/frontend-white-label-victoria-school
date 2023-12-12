import { BookOpen } from 'react-feather'

export default [
  {
    id: 'lessons',
    title: 'Уроки',
    icon: <BookOpen size={20} />,
    navLink: '/lessons/students',
    permission: 'schoolAdmin:lessons',
    subscriptionExpiredDisable: true
  }
]