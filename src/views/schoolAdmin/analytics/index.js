import { Fragment } from 'react'

import AnalyticsLessons from './lessons'
import AnalyticsRevenue from './revenue'
import AnalyticsAverageCheck from './averageCheck'
import AnalyticsUsersActivity from './usersActivity'
import AnalyticsUsersPayments from './usersPayments'

const Analytics = () => {
  return (
    <Fragment>
      <AnalyticsUsersActivity />
      <AnalyticsLessons />
      <AnalyticsRevenue />
      <AnalyticsAverageCheck />
      <AnalyticsUsersPayments />
    </Fragment>
  )
}

export default Analytics
