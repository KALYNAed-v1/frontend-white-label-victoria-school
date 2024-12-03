import moment, { duration } from 'moment'

// ** React Imports
import { Fragment, createRef, useEffect, useState } from 'react'

// ** Reactstrap Imports
import {
  Card,
  Row,
  Col,
  Modal,
  Input,
  Label,
  Button,
  ModalBody,
  ModalHeader,
  FormFeedback,
  Dropdown
} from 'reactstrap'

// ** Third Party Components
import toast from 'react-hot-toast'
import { useForm, Controller } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

import { selectThemeColors } from '@utils'
import Spinner from '@src/@core/components/spinner/Loading-spinner'
import Flatpickr from 'react-flatpickr'
import Select, { components } from 'react-select' // eslint-disable-line

import useApi from '@src/api'

// ** Styles
import '@styles/react/libs/react-select/_react-select.scss'
import '@styles/react/libs/flatpickr/flatpickr.scss'
import { useDispatch, useSelector } from 'react-redux'
import { closeModal } from './store'
import { getTeacherSchedule } from '../store'


const defaultValues = {
  name: '',
  duration: ''
}

const options = [
  { value: 2, label: 'Урок заплановано', color: 'primary' },
  { value: 1, label: 'Урок проведено', color: 'primary' },
  { value: 0, label: 'Неявка учня (не списувати урок)', color: 'primary' },
  { value: 3, label: 'Неявка учня (списати урок)', color: 'primary' },
]

const CreateGroupModal = (props) => {
  const show = props.show || false
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [selectedTeacher, setSelectedTeacher] = useState(null)
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [selectedPlanDuration, setSelectedPlanDuration] = useState(null)
  const store = useSelector(store => store.teacherScheduleDetailModal)
  const { school } = useSelector(store => store.auth)

  const [lessonStart, setLessonStart] = useState(null)
  const [lessonStatus, setLessonStatus] = useState(null)
  const [duration, setDuration] = useState(60)

  const fileInput = createRef()

  // ** Hooks
  const {
    control,
    //setError,
    handleSubmit,
    formState: { errors },
    reset,
    setValue
  } = useForm({ defaultValues })

  useEffect(() => {
    if (store.data) {
      setLessonStart(store.data.startAt)
      setLessonStatus(store.data.status)
      setDuration(store.data.duration)
    }
  }, [store.data])

  const deleteLesson = () => {
    useApi
      .teacherScheduleDeleteLesson(store.data.id)
      .then(res => {
        dispatch(closeModal())
        dispatch(getTeacherSchedule())
      })
      .catch(err => {
        toast.error(err.response.data.message || err, {
          duration: 5000
        })
      })
    
  }

  const onSubmit = data => {
    data.lessonStart = lessonStart
    data.lessonStatus = lessonStatus
    data.lessonId = store.data.id
    data.duration = duration

    useApi
      .teacherScheduleUpdateLesson(data)
      .then(res => {
        dispatch(closeModal())
        dispatch(getTeacherSchedule())
      })
      .catch(err => {
        toast.error(err.response.data.message || err, {
          duration: 5000
        })
      })
  }

  const renderLoader = () => {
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

  const renderModalBody = () => {
    return (
      <Fragment>
      <div className='text-center mb-2'>
            <h1 className='mb-1'>Урок</h1>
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
                  dateFormat: 'Y-m-d H:i',
                  time_24hr: true,
                  minTime: Object.keys(school.workSchedule).length > 0 ? Object.keys(school.workSchedule)[0] : '00:00:00',
                  maxTime: Object.keys(school.workSchedule).length > 0 ? Object.keys(school.workSchedule)[Object.keys(school.workSchedule).length-2] : '23:59:59',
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
              <Button type='submit' className='me-1' color='primary' onClick={() => navigate(`/classes/${store.data.classId}`)}>
                Увійти в клас
              </Button>
              {
                store.data.class.roomLink !== '' && (
                  <Button className='me-1' color='primary' onClick={() => {
                    window.open(store.data.class.roomLink, '_blank').focus();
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

  return (
    <Fragment>
      <Modal isOpen={store.isModalOpened} toggle={() => dispatch(closeModal())} className='modal-dialog-centered modal-lg'>
        <ModalHeader className='bg-transparent' toggle={() => dispatch(closeModal())}></ModalHeader>
        <ModalBody className='px-sm-5 mx-50 pb-5'>
          {store.isLoading ? renderLoader() : null}
          {store.data ? renderModalBody() : null}
        </ModalBody>
      </Modal>
    </Fragment>
  )
}

export default CreateGroupModal
