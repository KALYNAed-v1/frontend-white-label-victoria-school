import { useDispatch, useSelector } from "react-redux"

// ** Reactstrap Imports
import { Row, Col } from 'reactstrap'

import StatsHorizontalUsersActivity from '@components/widgets/stats/StatsHorizontalUsersActivity'
import { Fragment, useEffect } from "react"

import { getAnalyticsUsersActivity } from "./store"
import { Clock, Coffee, User, UserX, Users } from "react-feather"


const AnalyticsUsersActivity = () => {
  const dispatch = useDispatch()

  const store = useSelector(store => store.teacherAnalyticsUsersActivity)

  useEffect(() => {
    dispatch(getAnalyticsUsersActivity())
  }, [store.params])

  let students = 0
  let groups = 0
  let classes = 0
  let plannedLessons = 0

  if (!store.isLoading && store.data) {
    students = store.data.students
    groups = store.data.groups
    classes = store.data.classes
    plannedLessons = store.data.plannedLessons
  }


  return (
    <Fragment>
      <Row>
        <Col lg='3' sm='6'>
          <StatsHorizontalUsersActivity isLoading={store.isLoading} icon={<User size={21} />} color='primary' stats={students.toString()} statTitle='Індивідуальні студенти' />
        </Col>
        <Col lg='3' sm='6'>
          <StatsHorizontalUsersActivity isLoading={store.isLoading} icon={<Users size={21} />} color='primary' stats={groups.toString()} statTitle='Групи' />
        </Col>
        <Col lg='3' sm='6'>
          <StatsHorizontalUsersActivity isLoading={store.isLoading} icon={<Coffee size={21} />} color='primary' stats={classes.toString()} statTitle='Класи' />
        </Col>
        <Col lg='3' sm='6'>
          <StatsHorizontalUsersActivity isLoading={store.isLoading} icon={<Clock size={21} />} color='primary' stats={plannedLessons.toString()} statTitle='Заплановано уроків' />
        </Col>
      </Row>
    </Fragment>
  )
}

export default AnalyticsUsersActivity
