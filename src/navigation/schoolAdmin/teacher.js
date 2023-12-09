import { Briefcase, Circle } from 'react-feather'

export default [
  {
    id: 'teacher',
    title: 'Кабінет вчителя',
    icon: <Briefcase size={20} />,
    permission: 'schoolAdmin:teacher',
    children: [
      {
        id: 'teacher-schedule',
        title: 'Мій розклад',
        icon: <Circle size={12} />,
        navLink: '/schedule-my',
        permission: 'schoolAdmin:teacher'

      },
      {
        id: 'teacher-classes',
        title: 'Мої класи',
        icon: <Circle size={20} />,
        navLink: '/classes',
        permission: 'schoolAdmin:teacher'
      },
      {
        id: 'teacher-vocabulary',
        title: 'Мій словник',
        icon: <Circle size={20} />,
        navLink: '/vocabulary',
        permission: 'schoolAdmin:teacher'
      }
    ]
  }
]