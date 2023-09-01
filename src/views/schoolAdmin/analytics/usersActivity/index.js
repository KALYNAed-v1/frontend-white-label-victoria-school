import { useDispatch, useSelector } from "react-redux"

import Chart from 'react-apexcharts'
// ** Reactstrap Imports
import { Card, CardHeader, CardTitle, CardBody, Row, Col } from 'reactstrap'

import Spinner from '@src/@core/components/spinner/Loading-spinner'
import StatsHorizontalUsersActivity from '@components/widgets/stats/StatsHorizontalUsersActivity'
import { Fragment, useEffect } from "react"

import { getAnalyticsUsersActivity } from "./store"
import { Activity, AlertOctagon, Cpu, Server, User, UserX } from "react-feather"


const AnalyticsUsersActivity = () => {
  const dispatch = useDispatch()

  const store = useSelector(store => store.schoolAdminAnalyticsUsersActivity)

  useEffect(() => {
    dispatch(getAnalyticsUsersActivity())
  }, [store.params])

  let studentsNotActive = 0
  let studentsActive = 0
  let teachersNotActive = 0
  let teachersActive = 0

  if (!store.isLoading && store.data) {
    studentsNotActive = store.data.studentsNotActive
    studentsActive = store.data.studentsActive
    teachersActive = store.data.teachersActive
    teachersNotActive = store.data.teachersNotActive
  }


  return (
    <Fragment>
      <Row>
        <Col lg='3' sm='6'>
          <StatsHorizontalUsersActivity isLoading={store.isLoading} icon={<User size={21} />} color='success' stats={studentsActive.toString()} statTitle='Активні студенти' />
        </Col>
        <Col lg='3' sm='6'>
          <StatsHorizontalUsersActivity isLoading={store.isLoading} icon={<UserX size={21} />} color='danger' stats={studentsNotActive.toString()} statTitle='Не активні студенти' />
        </Col>
        <Col lg='3' sm='6'>
          <StatsHorizontalUsersActivity isLoading={store.isLoading} icon={<User size={21} />} color='success' stats={teachersActive.toString()} statTitle='Активні вичителі' />
        </Col>
        <Col lg='3' sm='6'>
          <StatsHorizontalUsersActivity isLoading={store.isLoading} icon={<UserX size={21} />} color='danger' stats={teachersNotActive.toString()} statTitle='Не активні вчителі' />
        </Col>
      </Row>
    </Fragment>
  )
}

export default AnalyticsUsersActivity
