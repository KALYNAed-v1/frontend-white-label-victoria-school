import moment from 'moment'
import React, { Fragment, useEffect, useState } from 'react'
import { Nav, NavItem, NavLink, Card, CardBody, CardHeader, CardTitle, Row, Col, Badge, Alert, Progress, Button } from 'reactstrap'

import '@styles/react/apps/app-users.scss'
import { useNavigate } from 'react-router-dom'

import { useDispatch, useSelector } from 'react-redux'
import { getTeacherSchedule } from './store'
import Spinner from '@src/@core/components/spinner/Loading-spinner'
import Calendar from './Calendar'
import DetailModal from './detailModal'

import '@styles/react/apps/app-calendar.scss'

// ** Custom Hooks
import { useRTL } from '@hooks/useRTL'
import classnames from 'classnames'
import CreateLessonModal from './createLessonModal'

const calendarsColor = {
  Business: 'primary',
  '1': 'success',
  '0': 'info',
  '2': 'warning',
  '3': 'danger',
  ETC: 'info'
}

const TeacherSchedule = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const store = useSelector((state) => state.teacherSchedule)
  const { school } = useSelector(state => state.auth)

  const [calendarApi, setCalendarApi] = useState(null)
  const [addSidebarOpen, setAddSidebarOpen] = useState(false)
  const [leftSidebarOpen, setLeftSidebarOpen] = useState(false)
  const [currentDate, setCurrentDate] = useState(new Date())

  useEffect(() => {
    dispatch(getTeacherSchedule())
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
      {store.expiredLessonsExists && (
        <Alert color='warning'>
          <div className='alert-body'>
            У вас є уроки, яким необхідно проставити статус. Перевірте графік!
          </div>
        </Alert>
      )}
      
    <div className='app-calendar overflow-hidden border'>
      <Row className='g-0'>
        <Col className='position-relative'>
          <Calendar
            isRtl={isRtl}
            store={store}
            dispatch={dispatch}
            blankEvent={blankEvent}
            calendarApi={calendarApi}
            school={school}
            selectEvent={(ev) => {
              console.log(ev)
            }}
            currentDate={currentDate}
            setCurrentDate={setCurrentDate}
            updateEvent={() => {}}
            calendarsColor={calendarsColor}
            setCalendarApi={setCalendarApi}
            handleAddEventSidebar={() => {}}
          />
        </Col>
        
      </Row>
    </div>
    <DetailModal />
    <CreateLessonModal />
  </Fragment>
   
  )
}

export default TeacherSchedule
