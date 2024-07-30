import React, { Suspense, useEffect } from 'react'

import moment from 'moment'
// ** Router Import
import Router from './router/Router'
import WS from './@core/ws'
import { useDispatch, useSelector } from 'react-redux'
import { Alert } from 'reactstrap'

import Spinner from '@src/@core/components/spinner/Loading-spinner'

import useApi from '@src/api'
import { handleLogout, handleSetData, setExpireSubscription } from './redux/auth'
import { getSystemInfo } from './redux/system'

const App = () => {
  const dispatch = useDispatch()
  const authStore = useSelector(state => state.auth)
  const systemStore = useSelector(state => state.system)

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
    dispatch(getSystemInfo())
  }, [])

  useEffect(() => {
    if (authStore.user && ['student', 'teacher'].includes(authStore.user.role) && authStore.isSubscriptionExpired) {
      dispatch(handleLogout())
    }
  }, [authStore.isSubscriptionExpired])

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

  if (systemStore.isLoading) {
    return (
      <Spinner />
    )
  }

  const maintenance = systemStore.data.find(d => d.key === 'maintenance')

  return (
    <Suspense fallback={null}>
      {
        maintenance && maintenance.data.status === 'planned' &&
        moment().isSameOrBefore(moment(maintenance.data.endAt), 'minutes') && 
        (
          <Alert color='primary' style={{
            position: 'relative',
            zIndex: 10000
          }}>
            <div className='alert-body'>
              <span className='fw-bold'>Увага! Заплановано технічні роботи.</span>
              <span>
                Технічні роботи будуть проводитись з {moment(maintenance.data.startAt).format('YYYY.MM.DD HH:mm')} по {moment(maintenance.data.endAt).format('YYYY.MM.DD HH:mm')}.
              </span>
            </div>
          </Alert>
        )
      }
      <Router />
    </Suspense>
  )
}

export default App
