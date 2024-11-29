import { lazy } from 'react'

const AllClasses = lazy(() => import('../../../views/schoolAdmin/allClasses/list'))
const AllClassesDetail = lazy(() => import('../../../views/schoolAdmin/allClasses/detail'))
const AllClassesHomeworkDetail = lazy(() => import('../../../views/schoolAdmin/allClasses/homework'))


const ClassesRoutes = [
  {
    path: '/all-classes',
    element: <AllClasses />
  },
  {
    path: '/all-classes/:id',
    element: <AllClassesDetail />
  },
  {
    path: '/all-classes/:classId/homework/:homeworkId',
    element: <AllClassesHomeworkDetail />
  }
]

export default ClassesRoutes
