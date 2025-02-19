import { Briefcase, Circle } from 'react-feather'

export default [
  {
    id: 'teacher',
    title: 'Кабінет вчителя',
    icon: <Briefcase size={20} />,
    permission: 'schoolAdmin:teacher',
    subscriptionExpiredDisable: true,
    children: [
      {
        id: 'teacher-schedule',
        title: 'Мій розклад',
        icon: <Circle size={12} />,
        navLink: '/schedule-my',
        permission: 'schoolAdmin:teacher',
        subscriptionExpiredDisable: true,

      },
      {
        id: 'teacher-classes',
        title: 'Мої класи',
        icon: <Circle size={20} />,
        navLink: '/classes',
        permission: 'schoolAdmin:teacher',
        subscriptionExpiredDisable: true,
      },
      {
        id: 'teacher-vocabulary',
        title: 'Мій словник',
        icon: <Circle size={20} />,
        navLink: '/vocabulary',
        permission: 'schoolAdmin:teacher',
        subscriptionExpiredDisable: true,
      },
      {
        id: 'teacher-marathons',
        title: 'Марафони',
        icon: <Circle size={20} />,
        navLink: '/marathons-my',
        permission: 'schoolAdmin:teacher',
        subscriptionExpiredDisable: true,
      },
    ]
  }
]