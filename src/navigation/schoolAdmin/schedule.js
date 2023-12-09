import { Calendar, Circle } from 'react-feather'

export default [
  {
    id: 'schedule',
    title: 'Розклад занять',
    icon: <Calendar size={20} />,
    children: [
      {
        id: 'schedule-my',
        title: 'Мій розклад',
        icon: <Circle size={12} />,
        navLink: '/schedule-my',
        permission: 'schoolAdmin:teacher'

      },
      {
        id: 'schedule-all',
        title: 'Загальний розклад',
        icon: <Circle size={12} />,
        navLink: '/schedule',
        permission: 'schoolAdmin:schedule'
      },
    ]
  }
]