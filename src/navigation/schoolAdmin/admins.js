import { User, Circle } from 'react-feather'

export default [
  {
    id: 'users',
    title: 'Користувачі',
    icon: <User size={20} />,
    children: [
      {
        id: 'users-admins',
        title: 'Адміністратори',
        icon: <Circle size={12} />,
        navLink: '/users/admins',
        permission: 'schoolAdmin:admins'
      },
      {
        id: 'users-teachers',
        title: 'Вчителі',
        icon: <Circle size={12} />,
        navLink: '/users/teachers',
        permission: 'schoolAdmin:teachers'
      },
      {
        id: 'users-students',
        title: 'Учні',
        icon: <Circle size={12} />,
        navLink: '/users/students',
        permission: 'schoolAdmin:students'
      }
    ]
  }
]