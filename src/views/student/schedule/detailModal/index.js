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
  FormFeedback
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
  const store = useSelector(store => store.studentScheduleDetailModal)
  const { school } = useSelector(store => store.auth)

  const [lessonStart, setLessonStart] = useState(null)
  const [lessonStatus, setLessonStatus] = useState(null)

  // ** Hooks
  const {
    formState: { errors },
  } = useForm({ defaultValues })

  useEffect(() => {
    if (store.data) {
      setLessonStart(store.data.startAt)
      setLessonStatus(store.data.status)
    }
  }, [store.data])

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
          
          <Row tag='form' className='gy-1 pt-75'>
            <Col xs={12}>
              <Label className='form-label' for='username'>
                Час уроку
              </Label>
              <Flatpickr
                required
                id='startDate'
                name='startDate'
                className='form-control'
                disabled={true}
                //onChange={date => setLessonStart(date[0])}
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
                isDisabled={true}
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
