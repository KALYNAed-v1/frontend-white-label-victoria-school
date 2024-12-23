import { lazy } from 'react'

const Documents = lazy(() => import('../../../views/student/documents'))

const DocumentsRoutes = [
  {
    path: '/documents',
    element: <Documents />
  }
]

export default DocumentsRoutes
