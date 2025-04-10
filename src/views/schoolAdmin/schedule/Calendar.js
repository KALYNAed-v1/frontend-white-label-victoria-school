// ** React Import
import { useEffect, useRef, memo } from 'react'

// ** Full Calendar & it's Plugins
import '@fullcalendar/react/dist/vdom'
import FullCalendar from '@fullcalendar/react'
import listPlugin from '@fullcalendar/list'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'
import allLocales from '@fullcalendar/core/locales-all'

// ** Third Party Components
import toast from 'react-hot-toast'
import { Menu } from 'react-feather'
import { Card, CardBody } from 'reactstrap'
import moment from 'moment'

const Calendar = props => {
  // ** Refs
  const calendarRef = useRef(null)

  // ** Props
  const {
    store,
    isRtl,
    calendarsColor,
    calendarApi,
    setCalendarApi,
    blankEvent,
    onDatesChanged,
    onDateClicked,
    school
  } = props

  console.log(school)
  // ** UseEffect checks for CalendarAPI Update
  useEffect(() => {
    if (calendarApi === null) {
      setCalendarApi(calendarRef.current.getApi())
    }
  }, [calendarApi])

  // ** calendarOptions(Props)
  const calendarOptions = {
    locales: allLocales,
    locale: 'uk', // the initial locale
    initialDate: store.params.startDate,
    events: store.data.length ? store.data.map(ev => {
      return {
        start: ev.startDate,
        end: ev.endDate,
        count: ev.lessonsCount,
        isPlanned: moment(ev.startDate).isAfter(moment()),
        title: ev.lessonsCount.toString(),
        status: ev.status,
        //display: 'background'
      }
    }) : [],
    plugins: [interactionPlugin, dayGridPlugin, timeGridPlugin, listPlugin],
    initialView: 'timeGridWeek',
    eventContent: function( info ) {
      return {html: `<center><h4 style="margin-top: 9px;">${info.event.title}</h4></center>`}
    },
    /*
      Enable dragging and resizing event
      ? Docs: https://fullcalendar.io/docs/editable
    */
    editable: false,

    allDaySlot: false,

    /*
      Enable resizing event from start
      ? Docs: https://fullcalendar.io/docs/eventResizableFromStart
    */
    eventResizableFromStart: true,

    /*
      Automatically scroll the scroll-containers during event drag-and-drop and date selecting
      ? Docs: https://fullcalendar.io/docs/dragScroll
    */
    dragScroll: true,

    /*
      Max number of events within a given day
      ? Docs: https://fullcalendar.io/docs/dayMaxEvents
    */
    dayMaxEvents: 1,

    /*
      Determines if day names and week names are clickable
      ? Docs: https://fullcalendar.io/docs/navLinks
    */
    navLinks: false,

    eventClassNames({ event: calendarEvent }) {
      // eslint-disable-next-line no-underscore-dangle
      const colorName = calendarsColor[calendarEvent._def.extendedProps.isPlanned ? 1 : 0]

      return [
        // Background Color
        `bg-light-secondary`
      ]
    },

    eventClick({ event: clickedEvent }) {
      // dispatch(selectEvent(clickedEvent))
      // handleAddEventSidebar()

      // * Only grab required field otherwise it goes in infinity loop
      // ! Always grab all fields rendered by form (even if it get `undefined`) otherwise due to Vue3/Composition API you might get: "object is not extensible"
      // event.value = grabEventDataFromEventApi(clickedEvent)

      // eslint-disable-next-line no-use-before-define
      // isAddNewEventSidebarActive.value = true
      onDateClicked(clickedEvent)
    },

    // customButtons: {
    //   sidebarToggle: {
    //     text: <Menu className='d-xl-none d-block' />,
    //     click() {
    //       // toggleSidebar(true)
    //     }
    //   },
    //   addLesson: {
    //     text: 'Додати урок',
    //     click() {
    //       onAddLessonClick()
    //     }
    //   }
    // },

    dateClick(info) {
      const ev = blankEvent
      ev.start = info.date
      ev.end = info.date
      
      onDateClicked(info)
    },

    datesSet: function(event) {
      onDatesChanged(event.startStr, event.endStr)
    },

    /*
      Handle event resize
      ? Docs: https://fullcalendar.io/docs/eventResize
    */
    eventResize({ event: resizedEvent }) {
      // console.log('eventResize ', resizedEvent)
      // dispatch(updateEvent(resizedEvent))
      // toast.success('Event Updated')
    },

    ref: calendarRef,

    // Get direction from app state (store)
    direction: isRtl ? 'rtl' : 'ltr',
    businessHours: {
      // days of week. an array of zero-based day of week integers (0=Sunday)
      daysOfWeek: [0, 1, 2, 3, 4, 5, 6 ], // Monday - Thursday
    
      startTime: Object.keys(school.workSchedule)[0] || '07:00', // a start time (10am in this example)
      endTime: moment(Object.keys(school.workSchedule)[Object.keys(school.workSchedule).length-1] || '22:00', 'HH:mm').add(59, 'm').format('HH:mm'), // an end time (6pm in this example)
    },
    slotMinTime: Object.keys(school.workSchedule)[0] || '07:00',
    slotMaxTime: moment(Object.keys(school.workSchedule)[Object.keys(school.workSchedule).length-1] || '22:00', 'HH:mm').add(59, 'm').format('HH:mm'),
    slotDuration: '01:00:00',
    dateIncrement(di) {
      console.log(di)
    }
  }

  return (
    <Card className='shadow-none border-0 mb-0 rounded-0'>
      <CardBody className='pb-0'>
        <FullCalendar {...calendarOptions} />
      </CardBody>
    </Card>
  )
}

export default memo(Calendar)
