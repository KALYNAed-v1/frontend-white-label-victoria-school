import { User, Circle, Settings, CreditCard, Cast, PieChart, Book } from 'react-feather'

export default [
  {
    id: 'analytics',
    title: 'Аналітика',
    icon: <PieChart size={20} />,
    navLink: '/analytics'
  },
  {
    id: 'users',
    title: 'Користувачі',
    icon: <User size={20} />,
    children: [
      {
        id: 'users-admins',
        title: 'Адміністратори',
        icon: <Circle size={12} />,
        navLink: '/users/admins'
      },
      {
        id: 'users-teachers',
        title: 'Вчителі',
        icon: <Circle size={12} />,
        navLink: '/users/teachers'
      },
      {
        id: 'users-students',
        title: 'Учні',
        icon: <Circle size={12} />,
        navLink: '/users/students'
      }
    ]
  },
  {
    id: 'admin-schools',
    title: 'Школи',
    icon: <Cast size={20} />,
    navLink: '/schools'
  },
  {
    id: 'plans',
    title: 'Тарифні плани',
    icon: <User size={20} />,
    children: [
      {
        id: 'plans-platform',
        title: 'Платформа',
        icon: <Circle size={12} />,
        navLink: '/plans/platform'
      },
      {
        id: 'plans-marathons',
        title: 'Марафони',
        icon: <Circle size={12} />,
        navLink: '/plans/marathons'
      },
    ]
  },
  // {
  //   id: 'admin-payments',
  //   title: 'Платежі',
  //   icon: <CreditCard size={20} />,
  //   navLink: '/payments'
  // },
  {
    id: 'admin-handbook',
    title: 'База знань',
    icon: <Book size={20} />,
    navLink: '/handbook'
  },
  {
    id: 'admin-system-settings',
    title: 'Налаштування',
    icon: <Settings size={20} />,
    navLink: '/system-settings'
  }
]