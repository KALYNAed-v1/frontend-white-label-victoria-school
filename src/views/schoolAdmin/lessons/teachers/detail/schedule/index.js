// ** React Imports
import { Fragment, useState, useEffect } from 'react'

// ** Third Party Components
import classnames from 'classnames'
import { Row, Col, Alert } from 'reactstrap'

// ** Calendar App Component Imports
import Calendar from './Calendar'

// ** Custom Hooks
import { useRTL } from '@hooks/useRTL'
import Spinner from '@src/@core/components/spinner/Loading-spinner'

// ** Store & Actions
import { useSelector, useDispatch } from 'react-redux'

// ** Styles
import '@styles/react/apps/app-calendar.scss'
import { getTeacherSchedule } from './store'

// ** CalendarColors
const calendarsColor = {
  Business: 'primary',
  '1': 'success',
  '0': 'info',
  '2': 'warning',
  '3': 'danger',
  ETC: 'info'
}

const CalendarComponent = ({ teacher }) => {
  // ** Variables
  const dispatch = useDispatch()
  const store = useSelector((state) => state.schoolAdminLessonsTeacherDetailSchedule)
  const { school } = useSelector(state => state.auth)

  const [calendarApi, setCalendarApi] = useState(null)
  const [addSidebarOpen, setAddSidebarOpen] = useState(false)
  const [leftSidebarOpen, setLeftSidebarOpen] = useState(false)


  // ** Hooks
  const [isRtl] = useRTL()

  // ** AddEventSidebar Toggle Function
  const handleAddEventSidebar = () => setAddSidebarOpen(!addSidebarOpen)

  // ** LeftSidebar Toggle Function
  const toggleSidebar = val => setLeftSidebarOpen(val)

  // ** Blank Event Object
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

  const progressComponent = () => {
    return (
      <div className='mb-5'>
        <Spinner />
      </div>
    )
  }


  // ** refetchEvents
  const refetchEvents = () => {
    if (calendarApi !== null) {
      calendarApi.refetchEvents()
    }
  }

  // ** Fetch Events On Mount
  useEffect(() => {
    dispatch(getTeacherSchedule({
      teacherId: teacher.id
    }))
    // dispatch(fetchEvents(store.selectedCalendars))
  }, [teacher.id])

  if (store.isLoading) {
    return progressComponent()
  }

  return (
    <Fragment>
      {store.expiredLessonsExists && (
        <Alert color='warning'>
          <div className='alert-body'>
            У вчителя є уроки, яким необхідно проставити статус!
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
              updateEvent={() => {}}
              calendarsColor={calendarsColor}
              setCalendarApi={setCalendarApi}
              handleAddEventSidebar={() => {}}
            />
          </Col>
          <div
            className={classnames('body-content-overlay', {
              show: leftSidebarOpen === true
            })}
            onClick={() => toggleSidebar(false)}
          ></div>
        </Row>
      </div>
    </Fragment>
  )
}

export default CalendarComponent
