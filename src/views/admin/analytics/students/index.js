import { useDispatch, useSelector } from "react-redux"

import Chart from 'react-apexcharts'
// ** Reactstrap Imports
import { Card, CardHeader, CardTitle, CardBody, Row, Col } from 'reactstrap'

import Spinner from '@src/@core/components/spinner/Loading-spinner'
import StatsHorizontalUsersActivity from '@components/widgets/stats/StatsHorizontalUsersActivity'
import { Fragment, useEffect } from "react"

import { getAnalyticsStudents } from "./store"
import { Activity, AlertOctagon, Briefcase, Cpu, Server, User, UserX } from "react-feather"


const AnalyticsStudents = (props) => {
  const dispatch = useDispatch()

  const store = useSelector(store => store.adminAnalyticsStudents)

  useEffect(() => {
    dispatch(getAnalyticsStudents({
      startDate: props.startDate,
      endDate: props.endDate,
      schoolId: props.schoolId
    }))
  }, [props.startDate, props.endDate, props.schoolId])

  let studentsActive = 0
  let studentsDisactive = 0
  let studentsNotActive = 0

  if (!store.isLoading && store.data) {
    studentsActive = store.data.studentsActive
    studentsDisactive = store.data.studentsDisactive
    studentsNotActive = store.data.studentsNotActive
  }

  return (
    <Fragment>
      <Row>
        <Col lg='4' sm='6'>
          <StatsHorizontalUsersActivity isLoading={store.isLoading} icon={<User size={21} />} color='success' stats={studentsActive.toString()} statTitle='Активні студенти' />
        </Col>
        <Col lg='4' sm='6'>
          <StatsHorizontalUsersActivity isLoading={store.isLoading} icon={<User size={21} />} color='warning' stats={studentsNotActive.toString()} statTitle='Неактивні студенти' />
        </Col>
        <Col lg='4' sm='6'>
          <StatsHorizontalUsersActivity isLoading={store.isLoading} icon={<UserX size={21} />} color='danger' stats={studentsDisactive.toString()} statTitle='Деактивовані студенти' />
        </Col>
      </Row>
    </Fragment>
  )
}

export default AnalyticsStudents
