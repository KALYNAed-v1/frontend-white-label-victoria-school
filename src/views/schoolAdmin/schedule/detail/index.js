import { Modal, ModalBody, ModalHeader } from "reactstrap"
import PerfectScrollbar from 'react-perfect-scrollbar'
import { MessageSquare, PhoneCall, X } from "react-feather"
import { useSelector } from "react-redux"
import Spinner from '@src/@core/components/spinner/Loading-spinner'
import Avatar from '@components/avatar'

import Timeline from "./Timeline"
import { Fragment } from "react"
import moment from "moment"

const ScheduleDetail = ({
  closeModal
}) => {
  const store = useSelector(state => state.schoolAdminScheduleDetail)
  const CloseBtn = <X className='cursor-pointer' size={15} onClick={closeModal} />

  const progressComponent = () => {
    return (
      <div className='mb-5'>
        <Spinner />
      </div>
    )
  }

  const renderLesson = (lesson) => {
    return (
      <Timeline data={[{
        startDate: moment(lesson.startAt).format('HH:mm'),
        endDate: moment(lesson.endAt).format('HH:mm'),
        customContent: (
          <Fragment>
            <div className='d-flex justify-content-between flex-wrap'>
              <div className='d-flex align-items-center mt-50'>
                {
                  lesson.class.teacher.avatar ? 
                  (
                    <Avatar img={lesson.class.teacher.avatar.originalUrl} className='me-1' />
                  ) : (
                    <Avatar initials content={`${lesson.class.teacher.firstName} ${lesson.class.teacher.lastName}`} className='me-1' />
                  )
                }
                <div>
                  <h6 className='mb-0'>{lesson.class.teacher.firstName} {lesson.class.teacher.lastName}</h6>
                  <span className='text-muted'>Викладач</span>
                </div>
              </div>
              <div className='d-flex align-items-center mt-50'>
                {
                  lesson.class.type === 'personal' ?
                  (
                    <Fragment>
                      {
                        lesson.class.student.avatar ? 
                        (
                          <Avatar img={lesson.class.student.avatar.originalUrl} className='me-1' />
                        ) : (
                          <Avatar initials content={`${lesson.class.student.firstName} ${lesson.class.student.lastName}`} className='me-1' />
                        )
                      }
                      <div>
                        <h6 className='mb-0'>{lesson.class.student.firstName} {lesson.class.student.lastName}</h6>
                        <span className='text-muted'>Учень</span>
                      </div>
                    </Fragment>
                  ) : (
                    <Fragment>
                      {
                        lesson.class.group.logo ? 
                        (
                          <Avatar img={lesson.class.group.logo.originalUrl} className='me-1' />
                        ) : (
                          <Avatar initials content={`${lesson.class.group.name}`} className='me-1' />
                        )
                      }
                      <Avatar img={lesson.class.group.logo.originalUrl} className='me-1' />
                      <div>
                        <h6 className='mb-0'>{lesson.class.group.name}</h6>
                        <span className='text-muted'>Група</span>
                      </div>
                    </Fragment>
                  )
                }
              </div>
            </div>
          </Fragment>
        )
      }]} />
    )
  }

  return (
    <Modal
      isOpen={store.isModalOpened}
      className='sidebar-lg'
      toggle={closeModal}
      contentClassName='p-0 overflow-hidden'
      modalClassName='modal-slide-in event-sidebar'
    >
      <ModalHeader className='mb-1' toggle={closeModal} close={CloseBtn} tag='div'>
        <h5 className='modal-title'>
          Уроки
        </h5>
      </ModalHeader>
      <PerfectScrollbar options={{ wheelPropagation: false }}>
        <ModalBody className='flex-grow-1 pb-sm-0 pb-3'>
          { store.isLoading && progressComponent() }
          { !store.isLoading && store.data.length > 0 && store.data.map(lesson => renderLesson(lesson)) }
        </ModalBody>
      </PerfectScrollbar>
    </Modal>
  )
}

export default ScheduleDetail
