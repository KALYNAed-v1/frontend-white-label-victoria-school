import { lazy } from 'react'

const Marathons = lazy(() => import('../../../views/student/marathons/list'))
const MarathonsView = lazy(() => import('../../../views/student/marathons/view'))
const MarathonsLesson = lazy(() => import('../../../views/student/marathons/lesson'))

const MarathonsRoutes = [
  {
    path: '/marathons',
    element: <Marathons />
  },
  {
    path: '/marathons/:id',
    element: <MarathonsView />
  },
  {
    path: '/marathons/:id/lesson/:lessonId',
    element: <MarathonsLesson />
  }
]

export default MarathonsRoutes
