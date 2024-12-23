// ** React Imports
import { Fragment } from 'react'
import moment from 'moment'

// ** Routes Imports
import DashboardRoutes from './Dashboard'
import CalendarRoutes from './Calendar'
import ClassesRoutes from './Classes'
import MarathonsRoutes from './Marathons'
import NotificationsRoutes from './Notifications'
import DocumentsRoutes from './Documents'
import SettingsRoutes from './Settings'
import PlansRoutes from './Plans'
import ScheduleRoutes from './Schedule'
import VocabularyRoutes from './Vocabulary'
import SubscriptionExpiredRoutes from './SubscriptionExpired'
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
const DefaultRoute = '/classes'

// ** Merge Routes
const Routes = [
  ...DashboardRoutes,
  ...CalendarRoutes,
  ...ClassesRoutes,
  ...MarathonsRoutes,
  ...DocumentsRoutes,
  ...NotificationsRoutes,
  ...SettingsRoutes,
  ...PlansRoutes,
  ...ScheduleRoutes,
  ...VocabularyRoutes,
  ...SubscriptionExpiredRoutes,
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
const MergeLayoutRoutes = (layout, defaultLayout, isSubscriptionExpired, systemStore, user) => {
  const LayoutRoutes = []
  const maintenance = systemStore && systemStore.data && systemStore.data.find(s => s.key === 'maintenance')

  if (Routes) {
    Routes.filter(route => {
      if (
        maintenance && maintenance.data.status === 'planned' &&
        moment().isSameOrAfter(moment(maintenance.data.startAt), 'minutes') &&
        moment().isSameOrBefore(moment(maintenance.data.endAt), 'minutes')
      ) {
        return false
      }

      let isBlank = false
      if (isSubscriptionExpired || user.status === 'not_active') {
        if (route.path === '/subscription-expired' || route.path === '/inactive') {
          // ** Checks if Route layout or Default layout matches current layout
          if (
            (route.meta && route.meta.layout && route.meta.layout === layout) ||
            ((route.meta === undefined || route.meta.layout === undefined) && defaultLayout === layout)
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
      } else {
        // ** Checks if Route layout or Default layout matches current layout
        if (
          (route.meta && route.meta.layout && route.meta.layout === layout) ||
          ((route.meta === undefined || route.meta.layout === undefined) && defaultLayout === layout)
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

const getStudentRoutes = (layout, isSubscriptionExpired, systemStore, user) => {
  const defaultLayout = layout || 'vertical'
  const layouts = ['vertical', 'horizontal', 'blank']

  const AllRoutes = []

  layouts.forEach(layoutItem => {
    const LayoutRoutes = MergeLayoutRoutes(layoutItem, defaultLayout, isSubscriptionExpired, systemStore, user)

    AllRoutes.push({
      path: '/',
      element: getLayout[layoutItem] || getLayout[defaultLayout],
      children: LayoutRoutes
    })
  })
  return AllRoutes
}

export { DefaultRoute, TemplateTitle, Routes, getStudentRoutes }
