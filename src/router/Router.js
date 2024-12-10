// ** Router imports
import { lazy } from 'react'
import moment from 'moment'

// ** Router imports
import { useRoutes, Navigate } from 'react-router-dom'

// ** Layouts
import BlankLayout from '@layouts/BlankLayout'

// ** Hooks Imports
import { useLayout } from '@hooks/useLayout'

// ** Utils
//import { getUserData } from '../utility/Utils'

// ** GetRoutes
import { getRoutes } from './routes'
import { getStudentRoutes } from './routes/student'
import { getTeacherRoutes } from './routes/teacher'
import { getSchoolAdminRoutes } from './routes/schoolAdmin'
import { getAdminRoutes } from './routes/admin'
import { useSelector } from 'react-redux'
import Maintenance from '../views/errors/maintenance'
import NotFound from '../views/errors/not-found'

// ** Components
const Error = lazy(() => import('../views/pages/misc/Error'))
const Login = lazy(() => import('../views/auth/Login'))
const ForgotPassword = lazy(() => import('../views/auth/ForgotPassword'))
const ForgotPasswordFinish = lazy(() => import('../views/auth/ForgotPasswordFinish'))
const SignupSchool = lazy(() => import('../views/auth/SignupSchool'))
const InviteFinish = lazy(() => import('../views/auth/InviteFinish'))
const Session = lazy(() => import('../views/auth/Session'))
const NotAuthorized = lazy(() => import('../views/pages/misc/NotAuthorized'))


const Router = () => {
  // ** Hooks
  const { layout } = useLayout()
  const user = useSelector(state => state.auth.user)
  const isSubscriptionExpired = useSelector(state => state.auth.isSubscriptionExpired)
  const systemStore = useSelector(state => state.system)

  const maintenance = systemStore && systemStore.data && systemStore.data.find(s => s.key === 'maintenance')

  let allRoutes = []

  if (user) {
    if (user.role === 'student') {
      allRoutes = getStudentRoutes(layout, isSubscriptionExpired, systemStore, user)
    } else if (user.role === 'teacher') {
      allRoutes = getTeacherRoutes(layout, isSubscriptionExpired, systemStore, user)
    } else if (user.role === 'schoolAdmin') { 
      allRoutes = getSchoolAdminRoutes(layout, user, isSubscriptionExpired, systemStore)
    } else if (user.role === 'admin') {
      allRoutes = getAdminRoutes(layout)
    } else {
      allRoutes = getRoutes(layout)
    }
  }
  
  const getHomeRoute = () => {
    if (user) {
      if (user.role === 'student') {
        if (isSubscriptionExpired) {
          return '/subscription-expired'
        }

        if (user.status === 'not_active') {
          return '/inactive'
        }

        if (!user.isStudent) {
          return '/marathons'
        }

        return '/classes'
      }

      if (user.role === 'teacher') {
        if (isSubscriptionExpired) {
          return '/subscription-expired'
        }

        if (user.status === 'not_active') {
          return '/inactive'
        }

        return '/analytics'
      }

      if (user.role === 'schoolAdmin') {
        let url = '/lessons/students'

        if (user.permissions) {
          const userHasAnalyticsPermission = user.permissions.find(p => p.permission.key === 'schoolAdmin:analytics')
          const userHasSchedulePermission = user.permissions.find(p => p.permission.key === 'schoolAdmin:schedule')
          const userHasCoursesPermission = user.permissions.find(p => p.permission.key === 'schoolAdmin:courses')
          const userHasLessonsPermission = user.permissions.find(p => p.permission.key === 'schoolAdmin:lessons')
          const userHasSchoolSettingsPermission = user.permissions.find(p => p.permission.key === 'schoolAdmin:schoolSettings')

          if (userHasAnalyticsPermission) {
            url = '/analytics'
          } else if (userHasSchedulePermission) {
            url = '/schedule'
          } else if (userHasCoursesPermission) {
            url = '/courses'
          } else if (userHasLessonsPermission) {
            url = '/lessons/students'
          } else if (userHasSchoolSettingsPermission) {
            url = '/school-settings'
          }
        }

        if (isSubscriptionExpired) {
          url = '/school-settings'
        }

        if (user.status === 'not_active') {
          url = '/inactive'
        }

        if (
          maintenance && maintenance.data.status === 'planned' &&
          moment().isSameOrAfter(moment(maintenance.data.startAt), 'minutes') &&
          moment().isSameOrBefore(moment(maintenance.data.endAt), 'minutes')
        ) {
          url = '/maintenance'
        }

        return url
      }

      if (user.role === 'admin') {
        return '/analytics'
      }
    } else {
      return '/auth/login'
    }
  }

  const routes = useRoutes([
    {
      path: '/',
      index: true,
      element: <Navigate replace to={getHomeRoute()} />
    },
    {
      path: '/auth/login',
      element: <BlankLayout />,
      children: [{ path: '/auth/login', element: <Login /> }]
    },
    {
      path: '/auth/forgot-password',
      element: <BlankLayout />,
      children: [{ path: '/auth/forgot-password', element: <ForgotPassword /> }]
    },
    {
      path: '/auth/forgot-password/:userId/:hash',
      element: <BlankLayout />,
      children: [{ path: '/auth/forgot-password/:userId/:hash', element: <ForgotPasswordFinish /> }]
    },
    {
      path: '/auth/invite/:inviteId/:inviteCode',
      element: <BlankLayout />,
      children: [{ path: '/auth/invite/:inviteId/:inviteCode', element: <InviteFinish /> }]
    },
    {
      path: '/auth/session/:userId/:session',
      element: <BlankLayout />,
      children: [{ path: '/auth/session/:userId/:session', element: <Session /> }]
    },
    {
      path: '/maintenance',
      element: <BlankLayout />,
      children: [{ path: '/maintenance', element: <Maintenance /> }]
    },
    {
      path: '/auth/signup/school',
      element: <BlankLayout />,
      children: [{ path: '/auth/signup/school', element: <SignupSchool /> }]
    },
    {
      path: '*',
      element: <BlankLayout />,
      children: [{ path: '*', element: <NotFound /> }]
    },
    ...allRoutes
  ])

  return routes
}

export default Router
