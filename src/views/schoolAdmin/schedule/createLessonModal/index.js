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
import Avatar from '@components/avatar'

import { selectThemeColors } from '@utils'
import Spinner from '@src/@core/components/spinner/Loading-spinner'
import Flatpickr from 'react-flatpickr'
import Select, { components } from 'react-select' // eslint-disable-line

import AsyncSelect from 'react-select/async'

import useApi from '@src/api'

// ** Styles
import '@styles/react/libs/react-select/_react-select.scss'
import '@styles/react/libs/flatpickr/flatpickr.scss'
import { useDispatch, useSelector } from 'react-redux'
import { closeModal } from './store'
import { getSchoolAdminSchedule } from '../store'

const defaultValues = {
  name: '',
  duration: ''
}

const options = [
  { value: 2, label: 'Урок заплановано', color: 'primary' },
  { value: 1, label: 'Урок проведено', color: 'primary' },
  { value: 0, label: 'Неявка учня', color: 'primary' },
]


const CreateLessonModal = (props) => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { school } = useSelector(state => state.auth)
  const [selectedTeacher, setSelectedTeacher] = useState(null)
  const [selectedClass, setSelectedClass] = useState(null)
  const [selectedType, setSelectedType] = useState(null)
  const store = useSelector(store => store.schoolAdminScheduleCreateLessonModal)

  const [lessonStart, setLessonStart] = useState(null)
  const [duration, setDuration] = useState(60)

  // ** Hooks
  const {
    control,
    //setError,
    handleSubmit,
    formState: { errors },
    reset,
    setValue
  } = useForm({ defaultValues })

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

  const loadClasses = (q) => {
    return useApi
      .schoolAdminScheduleClasses({ q, teacherId: selectedTeacher })
      .then(res => {
        return res.data.data.classes.filter(item => item.student || item.group).map((item) => {
          if (item.type === 'personal') {
            item.value = item.id
            item.label = `${ item.student.firstName } ${ item.student.lastName } (студент)`
          } else {
            item.value = item.id
            item.label = `${ item.group.name } (група)`
          }
          
          return item;
        })
      })
      .catch(err => {
        console.log(err)
      })
  }

  const onSubmit = data => {
    data.lessonStart = lessonStart
    data.teacherId = selectedTeacher
    data.classId = selectedClass
    data.duration = duration

    useApi
      .schoolAdminScheduleCreateLesson(data)
      .then(res => {
        dispatch(closeModal())
        dispatch(getSchoolAdminSchedule())
      })
      .catch(err => {
        toast.error(err.response.data.message || err, {
          duration: 5000
        })
      })
  }

  const ClassComponent = ({ data, ...props }) => {
    if (data.type === 'personal') {
      return (
        <components.Option {...props}>
          <div className='d-flex flex-wrap align-items-center'>
            { data.student.avatar ? 
              (<Avatar className='my-0 me-1' size='sm' img={data.student.avatar.originalUrl} />) :
              (<Avatar className='my-0 me-1' size='sm' initials content={`${data.student.firstName} ${data.student.lastName}`} />)
            }
            <div>{`${data.student.firstName} ${data.student.lastName} (студент)`}</div>
          </div>
        </components.Option>
      )
    }

    return (
      <components.Option {...props}>
        <div className='d-flex flex-wrap align-items-center'>
          { data.group.logo ? 
            (<Avatar className='my-0 me-1' size='sm' img={data.group.logo.originalUrl} />) :
            (<Avatar className='my-0 me-1' size='sm' initials content={`${data.group.name}`} />)
          }
          <div>{`${data.group.name} (група)`}</div>
        </div>
      </components.Option>
    )
  }

  const TeacherComponent = ({ data, ...props }) => {
    return (
      <components.Option {...props}>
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

  const renderModalBody = () => {
    return (
      <Fragment>
      <div className='text-center mb-2'>
            <h1 className='mb-1'>Новий урок</h1>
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
                Оберіть клас
              </Label>
              <AsyncSelect
                key={selectedTeacher ? selectedTeacher : 'default'}
                defaultOptions
                isDisabled={!selectedTeacher}
                isClearable={false}
                name='db-react-select'
                className='react-select'
                classNamePrefix='select'
                onChange={(v) => {
                  setSelectedClass(v.id)
                }}
                theme={selectThemeColors}
                loadOptions={(q) => loadClasses(q)}
                components={{
                  Option: ClassComponent
                }}
              />
            </Col>
            
            <Col xs={12} className='text-center mt-2 pt-50'>
              <Button type='submit' className='me-1' color='primary'>
                Зберегти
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
        {renderModalBody()}
        </ModalBody>
      </Modal>
    </Fragment>
  )
}

export default CreateLessonModal
