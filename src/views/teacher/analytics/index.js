import { Fragment } from 'react'

import AnalyticsLessons from './lessons'
import AnalyticsUsersActivity from './usersActivity'

const Analytics = () => {
  return (
    <Fragment>
      <AnalyticsUsersActivity />
      <AnalyticsLessons />
    </Fragment>
  )
}

export default Analytics
