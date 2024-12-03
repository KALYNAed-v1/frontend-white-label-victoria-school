import { Fragment } from 'react'

import AnalyticsLessons from './lessons'
import AnalyticsRevenue from './revenue'
import AnalyticsAverageCheck from './averageCheck'
import AnalyticsUsersActivity from './usersActivity'
import AnalyticsUsersPayments from './usersPayments'
import AnalyticsUsersExpired from './usersExpired'
import { useSelector } from 'react-redux'

const Analytics = () => {
  const { school } = useSelector(state => state.auth) 

  return (
    <Fragment>
      <AnalyticsUsersActivity />
      <AnalyticsLessons />
      { school.plansType === 1 && (<AnalyticsRevenue />)}
      { school.plansType === 1 && (<AnalyticsAverageCheck />)}
      { school.plansType === 1 && (<AnalyticsUsersPayments />)}
      <AnalyticsUsersExpired />
    </Fragment>
  )
}

export default Analytics
