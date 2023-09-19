import { lazy } from 'react'

const Vocabulary = lazy(() => import('../../../views/student/vocabulary'))

const VocabularyRoutes = [
  {
    path: '/vocabulary',
    element: <Vocabulary />
  }
]

export default VocabularyRoutes
