import React, { Suspense, useEffect } from 'react'

// ** Router Import
import Router from './router/Router'
import WS from './@core/ws'
import { useDispatch, useSelector } from 'react-redux'

import useApi from '@src/api'
import { handleSetData } from './redux/auth'

const App = () => {
  const dispatch = useDispatch()
  const authStore = useSelector(state => state.auth)

  useEffect(() => {
    WS.connect()
  }, [])

  useEffect(() => {
    const token = localStorage.getItem('accessToken')
    if (token) {
      useApi.authGetData().then((response) => {
        if (response.data.success && response.data.data) {
          dispatch(handleSetData({
            school: response.data.data.school || null,
            user: response.data.data.user
          }))
        }
      })
    }
  }, [])

  return (
    <Suspense fallback={null}>
      <Router />
    </Suspense>
  )
}

export default App
