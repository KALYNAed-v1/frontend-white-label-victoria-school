// ** React Imports
import { Fragment } from 'react'
import moment from 'moment'
import { Navigate } from 'react-router-dom'

// ** Routes Imports
import DashboardRoutes from './Dashboard'
import SettingsRoutes from './Settings'
import AdminsRoutes from './Admins'
import TeachersRoutes from './Teachers'
import StudentsRoutes from './Students'
import CoursesRoutes from './Courses'
import CoursesKalynaAcademyRoutes from './CoursesKalynaAcademy'
import SchoolSettingsRoutes from './SchoolSettings'
import ScheduleRoutes from './Schedule'
import ScheduleMyRoutes from './ScheduleMy'
import AnalyticsRoutes from './Analytics'
import LessonsRoutes from './Lessons'
import HandbookRoutes from './Handbook'
import ClassesRoutes from './Classes'
import VocabularyRoutes from './Vocabulary'
import MarathonsRoutes from './Marathons'
import MarathonsMyRoutes from './MarathonsMy'
import AllClassesRoutes from './AllClasses'
import InactiveRoutes from './Inactive'

// ** Layouts
import BlankLayout from '@layouts/BlankLayout'
import VerticalLayout from '@src/layouts/VerticalLayout'
import HorizontalLayout from '@src/layouts/HorizontalLayout'
import LayoutWrapper from '@src/@core/layouts/components/layout-wrapper'

// ** Route Components
import PublicRoute from '@components/routes/PublicRoute'

// ** Utils
import { isObjEmpty } from '@utils'

const getLayout = {
  blank: <BlankLayout />,
  vertical: <VerticalLayout />,
  horizontal: <HorizontalLayout />
}

// ** Document title
const TemplateTitle = '%s'

// ** Default Route
const DefaultRoute = '/schedule'

// ** Merge Routes
const Routes = [
  ...AnalyticsRoutes,
  ...DashboardRoutes,
  ...SettingsRoutes,
  ...AdminsRoutes,
  ...TeachersRoutes,
  ...ClassesRoutes,
  ...StudentsRoutes,
  ...CoursesRoutes,,
  ...AllClassesRoutes,
  ...CoursesKalynaAcademyRoutes,
  ...SchoolSettingsRoutes,
  ...ScheduleRoutes,
  ...ScheduleMyRoutes,
  ...LessonsRoutes,
  ...HandbookRoutes,
  ...VocabularyRoutes,
  ...MarathonsRoutes,
  ...MarathonsMyRoutes,
  ...InactiveRoutes
]

const getRouteMeta = route => {
  if (isObjEmpty(route.element.props)) {
    if (route.meta) {
      return { routeMeta: route.meta }
    } else {
      return {}
    }
  }
}

// ** Return Filtered Array of Routes & Paths
const MergeLayoutRoutes = (layout, defaultLayout, user, isSubscriptionExpired, systemStore) => {
  const maintenance = systemStore && systemStore.data && systemStore.data.find(s => s.key === 'maintenance')
  const LayoutRoutes = []

  if (Routes) {
    Routes.filter(route => {
      if (
        maintenance && maintenance.data.status === 'planned' &&
        moment().isSameOrAfter(moment(maintenance.data.startAt), 'minutes') &&
        moment().isSameOrBefore(moment(maintenance.data.endAt), 'minutes')
      ) {
        console.log(maintenance)
        return false
      }


      let isBlank = false
      let userHasPermisssion = user && (!route.permission || (user.permissions && user.permissions.find(p => p.permission.key === route.permission)))
      const openedPaths = [
        '/users/admins',
        '/users/admins/:id',
        '/handbook',
        '/handbook/:id',
        '/school-settings',
        '/school-settings/payment/fondy/:orderId',
        '/settings',
        '/users/students',
        '/users/students/:id',
        '/users/teachers',
        '/users/teachers/:id'
      ]

      if (isSubscriptionExpired) {
        
        // ** Checks if Route layout or Default layout matches current layout
        if (
          (route.meta && route.meta.layout && route.meta.layout === layout) ||
          ((route.meta === undefined || route.meta.layout === undefined) && defaultLayout === layout)
          && userHasPermisssion
        ) {
          let RouteTag = PublicRoute

          if (!openedPaths.includes(route.path)) {
            RouteTag = () => <Navigate to='/' />
          }

          // ** Check for public or private route
          if (route.meta) {
            route.meta.layout === 'blank' ? (isBlank = true) : (isBlank = false)
            //RouteTag = route.meta.publicRoute ? PublicRoute : PublicRoute
          }
          if (route.element) {
            const Wrapper =
              // eslint-disable-next-line multiline-ternary
              isObjEmpty(route.element.props) && isBlank === false
                ? // eslint-disable-next-line multiline-ternary
                  LayoutWrapper
                : Fragment

            route.element = (
              <Wrapper {...(isBlank === false ? getRouteMeta(route) : {})}>
                <RouteTag route={route}>{route.element}</RouteTag>
              </Wrapper>
            )
          }

          // Push route to LayoutRoutes
          LayoutRoutes.push(route)
        }
        
      } else {
        // ** Checks if Route layout or Default layout matches current layout
        if (
          (route.meta && route.meta.layout && route.meta.layout === layout) ||
          ((route.meta === undefined || route.meta.layout === undefined) && defaultLayout === layout)
          && userHasPermisssion
        ) {
          let RouteTag = PublicRoute

          // ** Check for public or private route
          if (route.meta) {
            route.meta.layout === 'blank' ? (isBlank = true) : (isBlank = false)
            RouteTag = route.meta.publicRoute ? PublicRoute : PublicRoute
          }
          if (route.element) {
            const Wrapper =
              // eslint-disable-next-line multiline-ternary
              isObjEmpty(route.element.props) && isBlank === false
                ? // eslint-disable-next-line multiline-ternary
                  LayoutWrapper
                : Fragment

            route.element = (
              <Wrapper {...(isBlank === false ? getRouteMeta(route) : {})}>
                <RouteTag route={route}>{route.element}</RouteTag>
              </Wrapper>
            )
          }

          // Push route to LayoutRoutes
          LayoutRoutes.push(route)
        }
      }
      
      return LayoutRoutes
    })
  }

  return LayoutRoutes
}

const getSchoolAdminRoutes = (layout, user, isSubscriptionExpired, systemStore) => {
  const defaultLayout = layout || 'vertical'
  const layouts = ['vertical', 'horizontal', 'blank']

  const AllRoutes = []

  layouts.forEach(layoutItem => {
    const LayoutRoutes = MergeLayoutRoutes(layoutItem, defaultLayout, user, isSubscriptionExpired, systemStore)

    AllRoutes.push({
      path: '/',
      element: getLayout[layoutItem] || getLayout[defaultLayout],
      children: LayoutRoutes
    })
  })
  return AllRoutes
}

export { DefaultRoute, TemplateTitle, Routes, getSchoolAdminRoutes }
