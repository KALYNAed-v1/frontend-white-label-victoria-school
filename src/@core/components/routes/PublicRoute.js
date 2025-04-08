// ** React Imports
import { Suspense } from 'react'

const PublicRoute = ({ children, route }) => {
  return <Suspense fallback={null}>{children}</Suspense>
}

export default PublicRoute
