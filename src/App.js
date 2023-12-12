import React, { Suspense, useEffect } from 'react'

import moment from 'moment'
// ** Router Import
import Router from './router/Router'
import WS from './@core/ws'
import { useDispatch, useSelector } from 'react-redux'

import useApi from '@src/api'
import { handleSetData, setExpireSubscription } from './redux/auth'

const App = () => {
  const dispatch = useDispatch()
  const authStore = useSelector(state => state.auth)

  setTimeout(() => {
    if (authStore && authStore.school && authStore.school.platformPlan) {
      if (moment().isAfter(moment(authStore.school.platformPlan.expiredAt), 'day')) {
        dispatch(setExpireSubscription(true))
      }
    }
  }, 30000)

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
