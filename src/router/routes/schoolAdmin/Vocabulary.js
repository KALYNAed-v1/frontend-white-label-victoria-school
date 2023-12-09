import { lazy } from 'react'

const Vocabulary = lazy(() => import('../../../views/schoolAdmin/vocabulary'))

const VocabularyRoutes = [
  {
    path: '/vocabulary',
    element: <Vocabulary />,
    permission: 'schoolAdmin:teacher'
  }
]

export default VocabularyRoutes
