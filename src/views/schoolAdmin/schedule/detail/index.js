import { Button, Col, Input, Label, Modal, ModalBody, ModalHeader, Row } from "reactstrap"
import PerfectScrollbar from 'react-perfect-scrollbar'
import { MessageSquare, PhoneCall, X } from "react-feather"
import { useDispatch, useSelector } from "react-redux"
import Spinner from '@src/@core/components/spinner/Loading-spinner'
import Avatar from '@components/avatar'
import { useForm, Controller } from 'react-hook-form'

import Timeline from "./Timeline"
import { Fragment, useEffect, useState } from "react"
import moment from "moment"
import { closeEditModal, setLesson } from "./store"
import Select, { components } from 'react-select' // eslint-disable-line

import AsyncSelect from 'react-select/async'

import { selectThemeColors } from '@utils'
import Flatpickr from 'react-flatpickr'

import useApi from '@src/api'
import { useNavigate } from "react-router-dom"
import { getSchoolAdminSchedule } from "../store"

const options = [
  { value: 2, label: 'Урок заплановано', color: 'primary' },
  { value: 1, label: 'Урок проведено', color: 'primary' },
  { value: 0, label: 'Неявка учня (не списувати урок)', color: 'primary' },
  { value: 3, label: 'Неявка учня (списати урок)', color: 'primary' },
]

const defaultValues = {
  name: '',
  duration: ''
}

const ScheduleDetail = ({
  closeModal
}) => {

  const {
    control,
    //setError,
    handleSubmit,
    formState: { errors },
    reset,
    setValue
  } = useForm({ defaultValues })

  const store = useSelector(state => state.schoolAdminScheduleDetail)
  const CloseBtn = <X className='cursor-pointer' size={15} onClick={closeModal} />

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { school } = useSelector(state => state.auth)
  const [selectedTeacher, setSelectedTeacher] = useState(null)
  const [lessonStart, setLessonStart] = useState(null)
  const [duration, setDuration] = useState(60)
  const [lessonStatus, setLessonStatus] = useState(null)
  const [selectedDefaultTeacher, setSelectedDefaultTeacher] = useState(null)

  useEffect(() => {
    if (store.selectedLesson) {
      setLessonStart(store.selectedLesson.startAt)
      setLessonStatus(store.selectedLesson.status)
      setDuration(store.selectedLesson.duration)
      setSelectedTeacher(store.selectedLesson.teacherId)

      if (store.selectedLesson.teacher) {
        setSelectedDefaultTeacher({
          label: `${store.selectedLesson.teacher.firstName} ${store.selectedLesson.teacher.lastName}`,
          value: store.selectedLesson.teacherId
        })
      }
      
    }
  }, [store.selectedLesson])

  const progressComponent = () => {
    return (
      <div className='mb-5'>
        <Spinner />
      </div>
    )
  }

  const OptionComponent = ({ data, ...props }) => {
    return (
      <components.Option {...props}>
        <span className={`bullet bullet-${data.color} bullet-sm me-50`}></span>
        {data.label}
      </components.Option>
    )
  }

  const loadTeachers = (q) => {
    return useApi
      .schoolAdminScheduleTeachers({ q })
      .then(res => {
        return res.data.data.teachers.map((item) => {
          item.value = item.id
          item.label = `${ item.firstName } ${ item.lastName }`
          
          return item;
        })
      })
      .catch(err => {
        console.log(err)
      })
  }

  const deleteLesson = () => {
    useApi
      .schoolAdminScheduleDeleteLesson(store.selectedLesson.id)
      .then(res => {
        dispatch(closeEditModal())
        dispatch(getSchoolAdminSchedule())
      })
      .catch(err => {
        toast.error(err.response.data.message || err, {
          duration: 5000
        })
      })
    
  }

  const onSubmit = data => {
    data.lessonStart = lessonStart
    data.teacherId = selectedTeacher
    data.duration = duration
    data.lessonStatus = lessonStatus
    data.lessonId = store.selectedLesson.id

    useApi
      .schoolAdminScheduleUpdateLesson(data)
      .then(res => {
        dispatch(closeEditModal())
        dispatch(getSchoolAdminSchedule())
      })
      .catch(err => {
        toast.error(err.response.data.message || err, {
          duration: 5000
        })
      })
  }

  const TeacherComponent = ({ data, ...props }) => {
    return (
      <components.Option {...props} isSelected={data.id === selectedTeacher}>
        <div className='d-flex flex-wrap align-items-center'>
          { data.avatar ? 
            (<Avatar className='my-0 me-1' size='sm' img={data.avatar.originalUrl} />) :
            (<Avatar className='my-0 me-1' size='sm' initials content={`${data.firstName} ${data.lastName}`} />)
          }
          <div>{`${data.firstName} ${data.lastName}`}</div>
        </div>
      </components.Option>
    )
  }

  const renderEditModalBody = () => {
    return (
      <Fragment>
      <div className='text-center mb-2'>
            <h1 className='mb-1'>Редагування уроку</h1>
          </div>
          
          <Row tag='form' className='gy-1 pt-75' onSubmit={handleSubmit(onSubmit)}>
          <Col xs={12}>
              <Label className='form-label' for='username'>
                Час уроку
              </Label>
              <Flatpickr
                required
                id='startDate'
                name='startDate'
                className='form-control'
                onChange={date => setLessonStart(date[0])}
                value={lessonStart}
                options={{
                  enableTime: true,
                  dateFormat: 'Y-m-d H:i'
                }}
              />
            </Col>

            {
              school.plansType === 0 && (
                <Col xs={12}>
                  <Label className='form-label' for='username'>
                    Тривалість уроку (хв.)
                  </Label>
                  <Input
                    id='duration' 
                    placeholder='Введіть тривалість уроку' 
                    value={duration}
                    type={'number'}
                    onChange={(e) => {
                      setDuration(e.target.value)
                    }}
                  />
                </Col>
              )
            }

            <Col xs={12}>
              <Label className='form-label' for='label'>
                Оберіть вчителя
              </Label>
              <AsyncSelect
                defaultOptions
                isClearable={false}
                name='db-react-select'
                className='react-select'
                classNamePrefix='select'
                // defaultInputValue={selectedTeacher}
                inputValue={selectedDefaultTeacher?.label}
                onChange={(v) => {
                  setSelectedTeacher(v.id)
                }}
                theme={selectThemeColors}
                loadOptions={(q) => loadTeachers(q)}
                components={{
                  Option: TeacherComponent
                }}
              />
            </Col>

            <Col xs={12}>
              <Label className='form-label' for='label'>
                Статус уроку
              </Label>
              <Select
                id='label'
                value={options.find(x => parseInt(x.value) === parseInt(lessonStatus))}
                options={options}
                theme={selectThemeColors}
                className='react-select'
                classNamePrefix='select'
                isClearable={false}
                isSearchable={false}
                onChange={data => setLessonStatus(data.value)}
                components={{
                  Option: OptionComponent
                }}
              />
             </Col>

            
            <Col xs={12} className='text-center mt-2 pt-50'>
              <Button type='submit' className='me-1' color='primary' onClick={() => navigate(`/all-classes/${store.selectedLesson.classId}`)}>
                Увійти в клас
              </Button>
              {
                store.selectedLesson.class.roomLink !== '' && (
                  <Button className='me-1' color='primary' onClick={() => {
                    window.open(store.selectedLesson.class.roomLink, '_blank').focus();
                  }}>
                    Перейти до зустрічі
                  </Button>
                )
              }
              <Button type='submit' className='me-1' color='primary'>
                Зберегти
              </Button>
              <Button type='reset' color='secondary' outline onClick={deleteLesson}>
                Видалити урок
              </Button>
            </Col>
          </Row>
      </Fragment>
    )
  }

  const renderLesson = (lesson) => {
    return (
      <Timeline data={[{
        startDate: moment(lesson.startAt).format('HH:mm'),
        endDate: moment(lesson.endAt).add(1, 'second').format('HH:mm'),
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
                      <div>
                        <h6 className='mb-0'>{lesson.class.group.name}</h6>
                        <span className='text-muted'>Група</span>
                      </div>
                    </Fragment>
                  )
                }
              </div>
            </div>
            <Row className={'pt-1'}>
              <Col xs={12}>
                <Button color={'primary'} onClick={() => dispatch(setLesson(lesson))}>Детальніше</Button>
              </Col>
            </Row>
          </Fragment>
        )
      }]} />
    )
  }

  console.log(store.selectedLesson)

  return (
    <Fragment>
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

      <Modal isOpen={store.isEditModalOpened} toggle={() => dispatch(closeEditModal())} className='modal-dialog-centered modal-lg'>
        <ModalHeader className='bg-transparent' toggle={() => dispatch(closeEditModal())}></ModalHeader>
        <ModalBody className='px-sm-5 mx-50 pb-5'>
          {store.selectedLesson ? renderEditModalBody() : null}
        </ModalBody>
      </Modal>
    </Fragment>
    
  )
}

export default ScheduleDetail
