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
import { useForm } from 'react-hook-form'
import AsyncSelect from 'react-select/async'
import Select, { components } from 'react-select'
import { selectThemeColors } from '@utils'

import useApi from '@src/api'

// ** Styles
import '@styles/react/libs/react-select/_react-select.scss'
import { useDispatch } from 'react-redux'
import { getLessonsStudent } from '../store'

const defaultValues = {}

const SetSchoolPlanModal = (props) => {
  const show = props.show || false
  const studentId = props.studentId || null
  const [loadedPlans, setLoadedPlans] = useState([])
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [selectedPlanDuration, setSelectedPlanDuration] = useState(null)
  const [selectedPlanPack, setSelectedPlanPack] = useState(null)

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

  const loadPlans = (q) => {
    return useApi
      .schoolAdminStudentGetSchoolPlansToSet(studentId)
      .then(res => {
        setLoadedPlans(res.data.data.plans)

        return res.data.data.plans.map((plan) => {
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
    useApi
      .schoolAdminStudentSetSchoolPlan(studentId, selectedPlanPack)
      .then(res => {
        setLoadedPlans([])
        setSelectedPlan(null)
        setSelectedPlanDuration(null)
        setSelectedPlanPack(null)
        props.closeModal()
        dispatch(getLessonsStudent(studentId))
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
            <h1 className='mb-1'>Додати тариф студенту</h1>
          </div>
          <Row tag='form' className='gy-1 pt-75' onSubmit={handleSubmit(onSubmit)}>
            <Col xs={12}>
              <Label className='form-label' for='username'>
                Оберіть тарифний план
              </Label>
              <AsyncSelect
                defaultOptions
                isSearchable={false}
                isClearable={false}
                name='db-react-select'
                className='react-select'
                classNamePrefix='select'
                onChange={(v) => { 
                  setSelectedPlan(v.id)
                  setSelectedPlanDuration(null)
                }}
                theme={selectThemeColors}
                loadOptions={(q) => loadPlans(q)}
                components={{
                  Option: PlanComponent
                }}
              />
            </Col>

            <Col xs={12}>
              <Label className='form-label' for='username'>
                Оберіть тривалість уроку
              </Label>
              <Select
                components={{ DropdownIndicator:() => null, IndicatorSeparator:() => null }}
                backspaceRemovesValue={false}
                isClearable={false}
                theme={selectThemeColors}
                name='colors'
                options={loadedPlans.find(lp => lp.id === selectedPlan) ? loadedPlans.find(lp => lp.id === selectedPlan).durations.map((d) => ({ value: `${d.id}`, label: `${d.duration} хв`, color: '#0052CC', isFixed: true })) : []}
                className='react-select'
                classNamePrefix='select'
                isDisabled={!selectedPlan}
                onChange={(value, action) => {
                  setSelectedPlanDuration(value.value)
                  setSelectedPlanPack(null)
                }}
                styles={{
                  // For the select itself (not the options)
                  control: (styles, { isDisabled }) => {
                    return {
                      ...styles,
                      color: isDisabled ? 'white' : 'white'
                    }
                  },
                  // For the options
                  option: (styles, { isDisabled }) => {
                    return {
                      ...styles,
                      backgroundColor: isDisabled ? 'white' : 'blue',
                      color: 'white'
                    }
                  }
                }}
              />
            </Col>

            <Col xs={12}>
              <Label className='form-label' for='username'>
                Оберіть пакет уроків
              </Label>
              <Select
                components={{ DropdownIndicator:() => null, IndicatorSeparator:() => null }}
                backspaceRemovesValue={false}
                isClearable={false}
                theme={selectThemeColors}
                name='colors'
                options={loadedPlans.find(lp => lp.id === selectedPlan) && loadedPlans.find(lp => lp.id === selectedPlan).durations.find(d => d.id === selectedPlanDuration) ? loadedPlans.find(lp => lp.id === selectedPlan).durations.find(d => d.id === selectedPlanDuration).packs.map((p) => ({ value: `${p.id}`, label: `${p.count} уроків ${p.amount ? ` - ${p.amount} UAH` : ''}`, color: '#0052CC', isFixed: true })) : []}
                className='react-select'
                classNamePrefix='select'
                isDisabled={!selectedPlan || !selectedPlanDuration}
                onChange={(value, action) => {
                  setSelectedPlanPack(value.value)
                }}
                styles={{
                  // For the select itself (not the options)
                  control: (styles, { isDisabled }) => {
                    return {
                      ...styles,
                      color: isDisabled ? 'white' : 'white'
                    }
                  },
                  // For the options
                  option: (styles, { isDisabled }) => {
                    return {
                      ...styles,
                      backgroundColor: isDisabled ? 'white' : 'blue',
                      color: 'white'
                    }
                  }
                }}
              />
            </Col>

            <Col xs={12} className='text-center mt-2 pt-50'>
              <Button type='submit' className='me-1' color='primary'>
                Додати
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

export default SetSchoolPlanModal
