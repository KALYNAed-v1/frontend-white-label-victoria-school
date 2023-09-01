import { Fragment } from 'react'

import AnalyticsLessons from './lessons'
import AnalyticsRevenue from './revenue'
import AnalyticsAverageCheck from './averageCheck'
import AnalyticsUsersActivity from './usersActivity'
import AnalyticsUsersPayments from './usersPayments'
import AnalyticsUsersExpired from './usersExpired'

const Analytics = () => {
  return (
    <Fragment>
      <AnalyticsUsersActivity />
      <AnalyticsLessons />
      <AnalyticsRevenue />
      <AnalyticsAverageCheck />
      <AnalyticsUsersPayments />
      <AnalyticsUsersExpired />
    </Fragment>
  )
}

export default Analytics
