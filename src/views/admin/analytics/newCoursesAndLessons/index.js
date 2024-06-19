import { useDispatch, useSelector } from "react-redux"

import Chart from 'react-apexcharts'
// ** Reactstrap Imports
import { Card, CardHeader, CardTitle, CardBody, Row, Col } from 'reactstrap'

import Spinner from '@src/@core/components/spinner/Loading-spinner'
import StatsHorizontalUsersActivity from '@components/widgets/stats/StatsHorizontalUsersActivity'
import { Fragment, useEffect } from "react"

import { getAnalyticsNewCoursesAndLessons } from "./store"
import { Activity, AlertOctagon, Book, BookOpen, Briefcase, Cpu, Server, User, UserX } from "react-feather"


const AnalyticsNewCoursesAndLessons = (props) => {
  const dispatch = useDispatch()

  const store = useSelector(store => store.adminAnalyticsNewCoursesAndLessons)

  useEffect(() => {
    dispatch(getAnalyticsNewCoursesAndLessons({
      startDate: props.startDate,
      endDate: props.endDate,
      schoolId: props.schoolId
    }))
  }, [props.startDate, props.endDate, props.schoolId])

  let courses = 0
  let lessons = 0

  if (!store.isLoading && store.data) {
    courses = store.data.courses
    lessons = store.data.lessons
  }

  return (
    <Fragment>
      <Row>
        <Col lg='6' sm='6'>
          <StatsHorizontalUsersActivity isLoading={store.isLoading} icon={<Book size={21} />} color='success' stats={courses.toString()} statTitle='Нові курси' />
        </Col>
        <Col lg='6' sm='6'>
          <StatsHorizontalUsersActivity isLoading={store.isLoading} icon={<BookOpen size={21} />} color='success' stats={lessons.toString()} statTitle='Нові уроки' />
        </Col>
      </Row>
    </Fragment>
  )
}

export default AnalyticsNewCoursesAndLessons
