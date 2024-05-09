// ** React Imports
import { Fragment, useState, useEffect } from 'react'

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
import { Controller, useForm } from 'react-hook-form'
import AsyncSelect from 'react-select/async'
import { components } from 'react-select'
import Avatar from '@components/avatar'
import { selectThemeColors } from '@utils'


import useApi from '@src/api'

// ** Styles
import '@styles/react/libs/react-select/_react-select.scss'
import { useDispatch } from 'react-redux'
import { getLessonsStudentsDetailClasses } from './store'

const defaultValues = {
  name: '',
  duration: ''
}


const ChangePlanModal = (props) => {
  const show = props.show || false
  const studentId = props.studentId || null
  const [selectedPlan, setSelectedPlan] = useState(null)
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

  useEffect(() => {
    if (props.selectedClass) {
      if (props.selectedClass) {
        if (props.selectedClass.schoolPlanId) {
          setSelectedPlan(props.selectedClass.schoolPlanId)
        }

        if (props.selectedClass.schoolPlan && props.selectedClass.schoolPlan.durations) {
          setPlansDurations(props.selectedClass.schoolPlan.durations)

          if (props.selectedClass.schoolPlanDurationId) {
            setValue(
              'duration', 
              props.selectedClass.schoolPlanDurationId
            )
          }
        }
      }
    }

    
  }, [props.selectedClass])

  console.log(props.selectedClass)

  const loadPlans = (q) => {
    return useApi
      .schoolAdminLessonsStudentsPlansToAttach({ q })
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
    data.planId = selectedPlan

    useApi
      .schoolAdminLessonsStudentsClassesChangePlan(props.selectedClass.id, data)
      .then(res => {
        reset({
          name: '',
          duration: ''
        })
        setSelectedPlan(null)
        props.closeModal()
        dispatch(getLessonsStudentsDetailClasses(studentId))
      })
      .catch(err => {
        toast.error(err.response.data.message || err, {
          duration: 5000
        })
      })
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
      <Modal isOpen={show} toggle={props.closeModal} className='modal-dialog-centered modal-lg'>
        <ModalHeader className='bg-transparent' toggle={props.closeModal}></ModalHeader>
        <ModalBody className='px-sm-5 mx-50 pb-5'>
          <div className='text-center mb-2'>
            <h1 className='mb-1'>Змінити тариф</h1>
          </div>
          <Row tag='form' className='gy-1 pt-75' onSubmit={handleSubmit(onSubmit)}>
          <Col xs={12}>
              <Label className='form-label' for='username'>
                Оберіть тариф
              </Label>
              {
                props.selectedClass && props.selectedClass.schoolPlan ?
                (<AsyncSelect
                  defaultOptions
                  defaultValue={{
                    ...props.selectedClass.schoolPlan,
                    label: `${props.selectedClass.schoolPlan.name}`,
                    value: props.selectedClass.schoolPlan.id
                  }}
                  defaultInputValue={`${props.selectedClass.schoolPlan.name}`}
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
            
            <Col xs={12} className='text-center mt-2 pt-50'>
              <Button type='submit' className='me-1' color='primary'>
                Зберегти
              </Button>
              <Button type='reset' color='secondary' outline onClick={props.closeModal}>
                Відмінити
              </Button>
            </Col>
          </Row>
        </ModalBody>
      </Modal>
    </Fragment>
  )
}

export default ChangePlanModal
