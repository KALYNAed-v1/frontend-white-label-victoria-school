// ** React Imports
import { Fragment, useState } from 'react'

// ** Reactstrap Imports
import {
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
import AsyncSelect from 'react-select/async'
import { components } from 'react-select'
import Avatar from '@components/avatar'
import { selectThemeColors } from '@utils'


import useApi from '@src/api'

// ** Styles
import '@styles/react/libs/react-select/_react-select.scss'
import { useDispatch, useSelector } from 'react-redux'
import { getLessonsStudentsDetailClasses } from './store'

const defaultValues = {
  name: '',
  duration: ''
}


const CreateClassModal = (props) => {
  const { school } = useSelector(state => state.auth)
  const show = props.show || false
  const studentId = props.studentId || null
  const [selectedTeacher, setSelectedTeacher] = useState(null)
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [selectedPlanDuration, setSelectedPlanDuration] = useState(null)
  const [plansDurations, setPlansDurations] = useState([])

  const dispatch = useDispatch()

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
      .schoolAdminLessonsGroupsTeachersToAttach({ q })
      .then(res => {
        return res.data.data.map((user) => {
          user.value = user.id
          user.label = `${ user.firstName } ${ user.lastName }`
          return user;
        })
      })
      .catch(err => {
        console.log(err)
      })
  }

  const loadPlans = (q) => {
    return useApi
      .schoolAdminLessonsGroupsPlansToAttach({ q })
      .then(res => {
        return res.data.data.map((plan) => {
          plan.value = plan.id
          plan.label = `${ plan.name }`
          return plan;
        })
      })
      .catch(err => {
        console.log(err)
      })
  }

  const onSubmit = data => {
    data.teacherId = selectedTeacher
    data.planId = selectedPlan
    data.studentId = studentId

    console.log(data)

    useApi
      .schoolAdminLessonsStudentsClassesCreate(studentId, data)
      .then(res => {
        reset({
          name: '',
          duration: ''
        })
        setSelectedTeacher(null)
        setSelectedPlan(null)
        setPlansDurations([])
        props.closeCreateModal()
        dispatch(getLessonsStudentsDetailClasses(studentId))
      })
      .catch(err => {
        toast.error(err.response.data.message || err, {
          duration: 5000
        })
      })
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

  const PlanComponent = ({ data, ...props }) => {
    return (
      <components.Option {...props}>
        <div className='d-flex flex-wrap align-items-center'>
          <div>{`${data.name}`}</div>
        </div>
      </components.Option>
    )
  }

  return (
    <Fragment>
      <Modal isOpen={show} toggle={props.closeCreateModal} className='modal-dialog-centered modal-lg'>
        <ModalHeader className='bg-transparent' toggle={props.closeCreateModal}></ModalHeader>
        <ModalBody className='px-sm-5 mx-50 pb-5'>
          <div className='text-center mb-2'>
            <h1 className='mb-1'>Створення нового класу</h1>
          </div>
          <Row tag='form' className='gy-1 pt-75' onSubmit={handleSubmit(onSubmit)}>
            <Col xs={12}>
              <Label className='form-label' for='username'>
                Назва класу
              </Label>
              <Controller
                name='name'
                control={control}
                render={({ field }) => (
                  <Input {...field} id='name' placeholder='Введіть назву класу' invalid={errors.name && true} />
                )}
              />
              {errors.name && <FormFeedback>Поле заповнено невірно</FormFeedback>}
            </Col>

            <Col xs={12}>
              <Label className='form-label' for='username'>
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
            {
              school.plansType !== 0 && (
                <Fragment>
                  <Col xs={12}>
                    <Label className='form-label' for='username'>
                      Оберіть тариф
                    </Label>
                    <AsyncSelect
                      defaultOptions
                      isClearable={false}
                      name='db-react-select'
                      className='react-select'
                      classNamePrefix='select'
                      onChange={(v) => {
                        setSelectedPlan(v.id) 
                        setPlansDurations(v.durations || [])
                        setValue('duration', v.durations[0].id || '')
                      }}
                      theme={selectThemeColors}
                      loadOptions={(q) => loadPlans(q)}
                      components={{
                        Option: PlanComponent
                      }}
                    />
                  </Col>

                  <Col xs={12}>
                    <Label className='form-label' for='duration'>
                      Тривалість уроку
                    </Label>
                    <Controller
                      name='duration'
                      control={control}
                      render={({ field }) => (
                        <Input {...field} type='select' name='duration' id='duration' placeholder='Трив. уроку' invalid={errors.duration && true}>
                          {plansDurations.map((ld, i) => (
                            <option value={ld.id}>{ld.duration} хвилин</option>
                          ))}
                        </Input>
                      )}
                    />
                    {errors.duration && <FormFeedback>Поле заповнено невірно</FormFeedback>}
                  </Col>
                </Fragment>
              )              
            }
            
            <Col xs={12} className='text-center mt-2 pt-50'>
              <Button type='submit' className='me-1' color='primary'>
                Створити
              </Button>
              <Button type='reset' color='secondary' outline onClick={props.closeCreateModal}>
                Відмінити
              </Button>
            </Col>
          </Row>
        </ModalBody>
      </Modal>
    </Fragment>
  )
}

export default CreateClassModal
