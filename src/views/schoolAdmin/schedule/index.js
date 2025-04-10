import moment from 'moment'
import React, { Fragment, useEffect, useState } from 'react'
import { Nav, NavItem, NavLink, Card, CardBody, CardHeader, CardTitle, Row, Col, Badge, Alert, Progress, Button } from 'reactstrap'

import '@styles/react/apps/app-users.scss'
import { useNavigate } from 'react-router-dom'

import { useDispatch, useSelector } from 'react-redux'
import { changeParams, getSchoolAdminSchedule } from './store'
import Spinner from '@src/@core/components/spinner/Loading-spinner'
import Calendar from './Calendar'

import '@styles/react/apps/app-calendar.scss'

// ** Custom Hooks
import { useRTL } from '@hooks/useRTL'
import classnames from 'classnames'
import { closeModal, getSchoolAdminScheduleDetail } from './detail/store'
import ScheduleDetail from './detail'
import CreateLessonModal from './createLessonModal'
import { openModal } from './createLessonModal/store'

const calendarsColor = {
  '2': 'warning',
  '1': 'success',
  '0': 'danger'
}

const Schedule = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const store = useSelector((state) => state.schoolAdminSchedule)
  const { school } = useSelector(state => state.auth)

  const [calendarApi, setCalendarApi] = useState(null)
  const [addSidebarOpen, setAddSidebarOpen] = useState(false)
  const [leftSidebarOpen, setLeftSidebarOpen] = useState(false)

  useEffect(() => {
    dispatch(getSchoolAdminSchedule())
  }, [])

  
  // ** Hooks
  const [isRtl] = useRTL()

  // ** AddEventSidebar Toggle Function
  const handleAddEventSidebar = () => setAddSidebarOpen(!addSidebarOpen)

  // ** LeftSidebar Toggle Function
  const toggleSidebar = val => setLeftSidebarOpen(val)

  // ** Blank Event Object
  const blankEvent = {
    title: '',
    start: '',
    end: '',
    allDay: false,
    url: '',
    extendedProps: {
      calendar: '',
      guests: [],
      location: '',
      description: ''
    }
  }

  // ** refetchEvents
  const refetchEvents = () => {
    if (calendarApi !== null) {
      calendarApi.refetchEvents()
    }
  }

  const onDatesChanged = (startDate, endDate) => {
    if (store.params.startDate !== startDate || store.params.endDate !== endDate) {
      dispatch(changeParams({
        startDate, endDate
      }))
      dispatch(getSchoolAdminSchedule())
    }
  }

  const onDateClicked = (date) => {
    console.log(date.start, date.end)
    dispatch(getSchoolAdminScheduleDetail({
      startDate: date.start,
      endDate: date.end
    }))
  }

  const onAddLessonClick = () => {
    dispatch(openModal())
  }

  const progressComponent = () => {
    return (
      <div className='mb-5'>
        <Spinner />
      </div>
    )
  }

  if (store.isLoading) {
    return progressComponent()
  }

  return (
    <Fragment>
      <Row className='justify-content-end'>
        <Col className='col-md-2 offset-md-7'>
          <Button
            color='primary'
            onClick={() => {
              onAddLessonClick()
            }}
          >
            Запланувати урок
          </Button>
        </Col>
      </Row>
    <div className='app-calendar overflow-hidden border mt-1'>
      
      <Row className='g-0'>
        <Col className='position-relative'>
          <Calendar
            isRtl={isRtl}
            school={school}
            store={store}
            dispatch={dispatch}
            blankEvent={blankEvent}
            calendarApi={calendarApi}
            selectEvent={() => {}}
            updateEvent={() => {}}
            calendarsColor={calendarsColor}
            setCalendarApi={setCalendarApi}
            handleAddEventSidebar={() => {}}
            onDatesChanged={onDatesChanged}
            onDateClicked={onDateClicked}
            onAddLessonClick={onAddLessonClick}
          />
        </Col>
        
      </Row>
    </div>
    <ScheduleDetail closeModal={() => dispatch(closeModal()) }/>
    <CreateLessonModal

    />
  </Fragment>
   
  )
}

export default Schedule
