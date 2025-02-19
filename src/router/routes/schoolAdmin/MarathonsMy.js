import { lazy } from 'react'

const Marathons = lazy(() => import('../../../views/schoolAdmin/marathonsMy/list'))
const MarathonsView = lazy(() => import('../../../views/schoolAdmin/marathonsMy/view'))
const MarathonsLesson = lazy(() => import('../../../views/schoolAdmin/marathonsMy/lesson'))

const MarathonsRoutes = [
  {
    path: '/marathons-my',
    element: <Marathons />
  },
  {
    path: '/marathons-my/:id',
    element: <MarathonsView />
  },
  {
    path: '/marathons-my/:id/lesson/:lessonId',
    element: <MarathonsLesson />
  }
]

export default MarathonsRoutes
