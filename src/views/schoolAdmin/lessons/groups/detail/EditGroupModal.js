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
import AsyncSelect from 'react-select/async'
import { components } from 'react-select'
import Avatar from '@components/avatar'
import { selectThemeColors } from '@utils'


import useApi from '@src/api'

// ** Styles
import '@styles/react/libs/react-select/_react-select.scss'
import EditGroupCropModal from './EditGroupCropModal'
import { useDispatch, useSelector } from 'react-redux'
import { getLessonsGroup } from './store'

const NO_IMAGE = 'data:image/png;base64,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'

const defaultValues = {
  name: '',
  duration: ''
}


const EditGroupModal = (props) => {
  const show = props.show || false
  const { school } = useSelector(state => state.auth)
  const navigate = useNavigate()
  const [avatar, setAvatar] = useState(NO_IMAGE)
  const [avatarName, setAvatarName] = useState('no-image.png')
  const [avatarMime, setAvatarMime] = useState('image/png')
  const [isCropModalOpened, setCropModalOpened] = useState(false)
  const [selectedTeacher, setSelectedTeacher] = useState(null)
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [selectedPlanDuration, setSelectedPlanDuration] = useState(null)
  const [plansDurations, setPlansDurations] = useState([])
  const [decrementLessonsBalanceForAll, setDecrementLessonsBalanceForAll] = useState(true)
  const dispatch = useDispatch()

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
    console.log('prop', props.store.group)
    if (props.store.group.id) {
      setValue('name', props.store.group.name)
      
      if (props.store.group.logo) {
        setAvatar(props.store.group.logo.originalUrl)
      }

      if (props.store.group.class) {
        setDecrementLessonsBalanceForAll(props.store.group.class.decrementLessonsBalanceForAll)
        if (props.store.group.class.teacher) {
          setSelectedTeacher(props.store.group.class.teacher.id)
        }

        if (props.store.group.class.schoolPlanId) {
          setSelectedPlan(props.store.group.class.schoolPlanId)
        }

        if (props.store.group.class.schoolPlan && props.store.group.class.schoolPlan.durations) {
          setPlansDurations(props.store.group.class.schoolPlan.durations)

          if (props.store.group.class.schoolPlanDurationId) {
            setValue(
              'duration', 
              props.store.group.class.schoolPlanDurationId
            )
          }
        }
      }
    }

    
  }, [props.store.group])

  const onCloseModal = () => {
    reset({
      name: '',
      duration: ''
    })

    setAvatar(null)
    setSelectedTeacher(null)
    setSelectedPlan(null)
    setPlansDurations([])
    setDecrementLessonsBalanceForAll(true)

    props.closeModal()
  }

  const onChange = e => {
    const reader = new FileReader(),
      files = e.target.files

    setAvatarName(files[0].name)
    setAvatarMime(files[0].type)

    reader.onload = function () {
      setAvatar(reader.result)
      setCropModalOpened(true)
    }

    reader.readAsDataURL(files[0])
  }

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
    data.decrementLessonsBalanceForAll = decrementLessonsBalanceForAll

    data.cover = {
      content: avatar,
      mime: avatarMime,
      name: avatarName
    }

    useApi
      .schoolAdminLessonsGroupsUpdate(props.store.group.id, data)
      .then(res => {
        onCloseModal()
        dispatch(getLessonsGroup(parseInt(props.store.group.id)))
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

  if (!props.store.group) {
    return null;
  }

  return (
    <Fragment>
      <Modal isOpen={show} toggle={onCloseModal} className='modal-dialog-centered modal-lg'>
        <ModalHeader className='bg-transparent' toggle={onCloseModal}></ModalHeader>
        <ModalBody className='px-sm-5 mx-50 pb-5'>
          <div className='text-center mb-2'>
            <h1 className='mb-1'>Редагування групи</h1>
          </div>
          <div className='d-flex'>
            <div className='me-25'>
              <img className='rounded me-50' src={avatar} alt='Generic placeholder image' height='100' width='100' />
            </div>
            <div className='d-flex align-items-end mt-75 ms-1'>
              <div>
                <Button tag={Label} className='mb-75 me-75' size='sm' color='primary'>
                  Завантажити
                  <Controller
                    name='image'
                    control={control}
                    render={({ field }) => (
                      <Input {...field} type='file' name='image' id='image' ref={fileInput} onChange={onChange} hidden accept='image/*' />
                    )}
                  />
                </Button>
                <p className='mb-0'>Дозволені формати JPG, GIF або PNG.</p>
              </div>
            </div>
          </div>
          <Row tag='form' className='gy-1 pt-75' onSubmit={handleSubmit(onSubmit)}>
            <Col xs={12}>
              <Label className='form-label' for='username'>
                Назва групи
              </Label>
              <Controller
                name='name'
                control={control}
                render={({ field }) => (
                  <Input {...field} id='name' placeholder='Введіть назву групи' invalid={errors.name && true} />
                )}
              />
              {errors.name && <FormFeedback>Поле заповнено невірно</FormFeedback>}
            </Col>

            <Col xs={12}>
              <Label className='form-label' for='username'>
                Оберіть вчителя
              </Label>
              {
                props.store.group.class && props.store.group.class.teacher ?
                (<AsyncSelect
                  defaultOptions
                  defaultValue={{
                    ...props.store.group.class.teacher,
                    label: `${props.store.group.class.teacher.firstName} ${props.store.group.class.teacher.lastName}`,
                    value: props.store.group.class.teacher.id
                  }}
                  defaultInputValue={`${props.store.group.class.teacher.firstName} ${props.store.group.class.teacher.lastName}`}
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
                />) :
                (<AsyncSelect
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
                />)
              }
              
            </Col>

            {
              school.plansType !== 0 && (
                <Fragment>
                  <Col xs={12}>
                    <Label className='form-label' for='username'>
                      Оберіть тариф
                    </Label>
                    {
                      props.store.group.class && props.store.group.class.schoolPlan ?
                      (<AsyncSelect
                        defaultOptions
                        defaultValue={{
                          ...props.store.group.class.schoolPlan,
                          label: `${props.store.group.class.schoolPlan.name}`,
                          value: props.store.group.class.schoolPlan.id
                        }}
                        defaultInputValue={`${props.store.group.class.schoolPlan.name}`}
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
                      />) :
                      (<AsyncSelect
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
                      />)
                    }
                    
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
                  <Col xs={12}>
                    <div className='form-check form-switch'>
                      <Input
                        type='switch' 
                        id={`is-decrement-lessons`}
                        name={`decrementLessonsBalanceForAll`}
                        checked={decrementLessonsBalanceForAll}
                        onChange={(e) => {
                          setDecrementLessonsBalanceForAll(e.target.checked)
                        }}
                      />
                        <Label for={`is-kalyna-academy-can-copy`} className='form-check-label'>
                          При завершені уроку списувати уроки у всіх студентів групи?
                        </Label>
                      </div>
                  </Col>
                </Fragment>
              )
            }
            
            
            
            <Col xs={12} className='text-center mt-2 pt-50'>
              <Button type='submit' className='me-1' color='primary'>
                Зберегти
              </Button>
              <Button type='reset' color='secondary' outline onClick={onCloseModal}>
                Відмінити
              </Button>
            </Col>
          </Row>
        </ModalBody>
      </Modal>
      <EditGroupCropModal
        isOpened={isCropModalOpened}
        toggleModal={() => setCropModalOpened(!isCropModalOpened)}
        image={avatar}
        applyCrop={(content, mime, name) => {
          setAvatar(content)
          setAvatarMime(mime)
          setAvatarName(name)
        }}
      />
    </Fragment>
  )
}

export default EditGroupModal
