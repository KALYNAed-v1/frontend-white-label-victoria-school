import React, { Suspense, useEffect } from 'react'

// ** Router Import
import Router from './router/Router'
import WS from './@core/ws'

const App = () => {
  useEffect(() => {
    WS.connect()
  }, [])

  return (
    <Suspense fallback={null}>
      <Router />
    </Suspense>
  )
}

export default App
