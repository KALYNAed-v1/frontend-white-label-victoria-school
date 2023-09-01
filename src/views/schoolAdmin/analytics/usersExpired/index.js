import React, { useEffect } from 'react'
import { Card, CardBody } from 'reactstrap'

import '@styles/react/apps/app-users.scss'
import { useNavigate } from 'react-router-dom'
import Table from './list/table'
import { useDispatch, useSelector } from 'react-redux'
import { getAnalyticsUsersExpired } from './store'

const AnalyticsUsersExpired = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const store = useSelector((state) => state.schoolAdminAnalyticsUsersExpired)

  useEffect(() => {
    dispatch(getAnalyticsUsersExpired())
  }, [])

  return (
    <div className='app-user-list'>
      <Card>
        <Table store={store} />
      </Card>
    </div>
  )
}

export default AnalyticsUsersExpired
