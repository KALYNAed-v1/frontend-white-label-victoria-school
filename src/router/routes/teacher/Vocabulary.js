import { lazy } from 'react'

const Vocabulary = lazy(() => import('../../../views/teacher/vocabulary'))

const VocabularyRoutes = [
  {
    path: '/vocabulary',
    element: <Vocabulary />
  }
]

export default VocabularyRoutes
