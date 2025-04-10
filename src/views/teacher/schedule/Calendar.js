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
import { useSelector } from 'react-redux'

import { changeParams, getTeacherScheduleDetail } from './detailModal/store'
import { openModal } from './createLessonModal/store'
import moment from "moment/moment";

const Calendar = props => {
  // ** Refs
  const calendarRef = useRef(null)
  const detailStore = useSelector(store => store.teacherScheduleDetailModal)

  // ** Props
  const {
    store,
    isRtl,
    dispatch,
    calendarsColor,
    calendarApi,
    setCalendarApi,
    blankEvent,
    school,
  } = props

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
    eventContent: function( info ) {
      return {html: info.event.title};
    },
    events: store.data.length ? store.data.map(ev => {
      let name = 'Unknown'

      if (ev) {
        if (ev.class && ev.class.type === 'personal' && ev.class.student) {
          if (ev.class.student.firstName || ev.class.student.lastName) {
            name = `<b>${ev.class.student.firstName} ${ev.class.student.lastName}</b>`

            switch(ev.status) {
              case 0: {
                name += '<br> Неявка учня (не списувати урок)'
              }
              break;
              case 1: {
                name += '<br> Урок проведено'
              }
              break;
              case 2: {
                name += '<br> Урок заплановано'
              }
              break;
              case 3: {
                name += '<br> Неявка учня (списати урок)'
              }
              break;
            }
          }
        } else if (ev.class && ev.class.type === 'group' && ev.class.group) {
          name = `<b>${ev.class.group.name}</b>`

          switch(ev.status) {
            case 0: {
              name += '<br> Неявка учня (не списувати урок)'
            }
            break;
            case 1: {
              name += '<br> Урок проведено'
            }
            break;
            case 2: {
              name += '<br> Урок заплановано'
            }
            break;
            case 3: {
              name += '<br> Неявка учня (списати урок)'
            }
            break;
          }
        }
      }

      return {
        lessonId: ev.id,
        start: ev.startAt,
        status: ev.status,
        end: ev.endAt,
        title: name,
        textColor: 'black'
        //display: 'background'
      }
    }) : [],
    plugins: [interactionPlugin, dayGridPlugin, timeGridPlugin, listPlugin],
    initialView: 'timeGridWeek',
    headerToolbar: {
      start: 'sidebarToggle, prev,next, title',
      end: ''
      //end: 'dayGridMonth,timeGridWeek,timeGridDay,listMonth'
    },
    /*
      Enable dragging and resizing event
      ? Docs: https://fullcalendar.io/docs/editable
    */
    editable: false,

    allDaySlot: false,

    datesSet: (data) => {
      console.log(data)
    },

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
    dayMaxEvents: 24,

    /*
      Determines if day names and week names are clickable
      ? Docs: https://fullcalendar.io/docs/navLinks
    */
    navLinks: false,

    eventClassNames({ event: calendarEvent }) {
      // eslint-disable-next-line no-underscore-dangle
      const colorName = calendarsColor[calendarEvent._def.extendedProps.status]

      return [
        // Background Color
        `bg-light-${colorName}`
      ]
    },

    eventClick({ event: clickedEvent }) {
      const lessonId = clickedEvent._def.extendedProps.lessonId || null

      dispatch(changeParams({
        lessonId
      }))
      dispatch(getTeacherScheduleDetail())
      // dispatch(selectEvent(clickedEvent))
      // handleAddEventSidebar()

      // * Only grab required field otherwise it goes in infinity loop
      // ! Always grab all fields rendered by form (even if it get `undefined`) otherwise due to Vue3/Composition API you might get: "object is not extensible"
      // event.value = grabEventDataFromEventApi(clickedEvent)

      // eslint-disable-next-line no-use-before-define
      // isAddNewEventSidebarActive.value = true
    },

    customButtons: {
      sidebarToggle: {
        text: <Menu className='d-xl-none d-block' />,
        click() {
          // toggleSidebar(true)
        }
      }
    },

    dateClick(info) {
      const ev = blankEvent
      ev.start = info.date
      ev.end = info.date

      dispatch(openModal(ev.start))
      
      //console.log(info)
    },

    

    /*
      Handle event resize
      ? Docs: https://fullcalendar.io/docs/eventResize
    */
    eventResize({ event: resizedEvent }) {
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
    dateIncrement(di) {
      console.log('increment', di)
    }
  }

  return (
    <Card className='shadow-none border-0 mb-0 rounded-0'>
      <CardBody className='pb-0'>
        <FullCalendar {...calendarOptions} />{' '}
      </CardBody>
    </Card>
  )
}

export default memo(Calendar)
