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

import useApi from '@src/api'

// ** Styles
import '@styles/react/libs/react-select/_react-select.scss'
import { useDispatch } from 'react-redux'
import { getLessonsStudent } from '../store'

const defaultValues = {}

const ChargeOffSchoolPlanModal = (props) => {
  const show = props.show || false
  const studentId = props.studentId || null
  const selectedPlanPack = props.chargeOffPlan || null
  const [count, setCount] = useState(1)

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

  const onSubmit = data => {
    console.log(studentId, selectedPlanPack, count)
    useApi
      .schoolAdminStudentChargeOffSchoolPlan(studentId, selectedPlanPack, count)
      .then(res => {
        toast.success('Уроки успішно списано', {
          duration: 5000
        })
        props.closeModal()
        dispatch(getLessonsStudent(studentId))
      })
      .catch(err => {
        toast.error(err.response.data.message || err, {
          duration: 5000
        })
      })
  }

  return (
    <Fragment>
      <Modal isOpen={show} toggle={props.closeModal} className='modal-dialog-centered modal-lg'>
        <ModalHeader className='bg-transparent' toggle={props.closeModal}></ModalHeader>
        <ModalBody className='px-sm-5 mx-50 pb-5'>
          <div className='text-center mb-2'>
            <h1 className='mb-1'>Списати уроки студенту</h1>
          </div>
          <Row tag='form' className='gy-1 pt-75' onSubmit={handleSubmit(onSubmit)}>
            <Col xs={12}>
              <Label className='form-label' for='username'>
                Кількість уроків для списання
              </Label>
              <Input
                name='count'
                defaultValue={1}
                value={count}
                type='number'
                onChange={(e) => {
                  setCount(e.target.value)
                }}
              />
            </Col>

            <Col xs={12} className='text-center mt-2 pt-50'>
              <Button type='submit' className='me-1' color='primary'>
                Списати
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

export default ChargeOffSchoolPlanModal
