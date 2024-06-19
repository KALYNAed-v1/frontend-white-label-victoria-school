import { useDispatch, useSelector } from "react-redux"

import Chart from 'react-apexcharts'
// ** Reactstrap Imports
import { Card, CardHeader, CardTitle, CardBody, Row, Col } from 'reactstrap'

import Spinner from '@src/@core/components/spinner/Loading-spinner'
import StatsHorizontalUsersActivity from '@components/widgets/stats/StatsHorizontalUsersActivity'
import { Fragment, useEffect } from "react"

import { getAnalyticsNewRegistrations } from "./store"
import { Activity, AlertOctagon, Briefcase, Cpu, Server, User, UserX } from "react-feather"


const AnalyticsNewRegistrations = (props) => {
  const dispatch = useDispatch()

  const store = useSelector(store => store.adminAnalyticsNewRegistrations)

  useEffect(() => {
    dispatch(getAnalyticsNewRegistrations({
      startDate: props.startDate,
      endDate: props.endDate,
      schoolId: props.schoolId
    }))
  }, [props.startDate, props.endDate, props.schoolId])

  let schools = 0
  let teachers = 0
  let students = 0

  if (!store.isLoading && store.data) {
    schools = store.data.schools
    teachers = store.data.teachers
    students = store.data.students
  }

  return (
    <Fragment>
      <Row>
        <Col lg='4' sm='6'>
          <StatsHorizontalUsersActivity isLoading={store.isLoading} icon={<Briefcase size={21} />} color='success' stats={schools.toString()} statTitle='Нові школи' />
        </Col>
        <Col lg='4' sm='6'>
          <StatsHorizontalUsersActivity isLoading={store.isLoading} icon={<User size={21} />} color='success' stats={students.toString()} statTitle='Нові студенти' />
        </Col>
        <Col lg='4' sm='6'>
          <StatsHorizontalUsersActivity isLoading={store.isLoading} icon={<User size={21} />} color='success' stats={teachers.toString()} statTitle='Нові вчителі' />
        </Col>
      </Row>
    </Fragment>
  )
}

export default AnalyticsNewRegistrations
