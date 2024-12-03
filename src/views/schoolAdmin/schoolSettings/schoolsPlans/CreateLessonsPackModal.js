import { Fragment } from 'react'

import {
  Row,
  Col,
  Modal,
  Input,
  Label,
  ModalBody,
  ModalHeader,
  FormFeedback,
  Button
} from 'reactstrap'

import { useForm, Controller } from 'react-hook-form'
import { useSelector } from 'react-redux'

const CreateLessonsPackModal = (props) => {
  const schoolSettings = useSelector((state) => state.schoolAdminSchoolSettings)

  console.log(schoolSettings)

  const show = props.show || false
  console.log(props)

  const {
    control,
    //setError,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      count: undefined,
      amount: undefined,
      expire: '1'
    }
  })

  const addDuration = (data) => {
    console.log(data)
    props.addPack(
      props.selectedDuration,
      parseInt(data.count),
      parseFloat(data.amount),
      parseInt(data.expire)
    )
    reset({
      count: undefined,
      amount: undefined,
      expire: '1'
    })
    props.closeModal()
  }


  return (
    <Fragment>
      <Modal isOpen={show} toggle={props.closeModal} className='modal-dialog-centered modal-sm'>
        <ModalHeader className='bg-transparent' toggle={props.closeModal}></ModalHeader>
        <ModalBody className='px-sm-5 mx-50 pb-5'>
          <div className='text-center mb-2'>
            <h4 className='mb-1'>Новий пакет уроків</h4>
          </div>

          <Row tag='form' className='gy-1 pt-75' onSubmit={handleSubmit(addDuration)}>
            <Col xs={12}>
              <Label className='form-label' for='count'>
                Кіль-сть уроків:
              </Label>
              <Controller
                name='count'
                control={control}
                render={({ field }) => (
                  <Input {...field} type='number' name='count' id='count' placeholder='1' invalid={errors.count && true} />
                )}
              />
              {errors.count && <FormFeedback>Поле заповнено невірно</FormFeedback>}
            </Col>

            { schoolSettings && schoolSettings.data && schoolSettings.data.settings.account.plansType === 1 ? (
              <Col xs={12}>
                <Label className='form-label' for='amount'>
                  Вартість (грн.):
                </Label>
                <Controller
                  name='amount'
                  control={control}
                  render={({ field }) => (
                    <Input {...field} type='number' name='amount' id='amount' placeholder='100' invalid={errors.amount && true} />
                  )}
                />
                {errors.amount && <FormFeedback>Поле заповнено невірно</FormFeedback>}
              </Col>
            ) : null }

            <Col xs={12}>
              <Label className='form-label' for='expire'>
                Термін дії:
              </Label>
              <Controller
                name='expire'
                control={control}
                render={({ field }) => (
                  <Input {...field} type='select' name='expire' id='expire' placeholder='Трив. уроку' invalid={errors.expire && true}>
                    <option value={1}>1 міс.</option>
                    <option value={2}>2 міс.</option>
                    <option value={3}>3 міс.</option>
                    <option value={4}>4 міс.</option>
                    <option value={5}>5 міс.</option>
                    <option value={6}>6 міс.</option>
                    <option value={7}>7 міс.</option>
                    <option value={8}>8 міс.</option>
                    <option value={9}>9 міс.</option>
                    <option value={10}>10 міс.</option>
                    <option value={11}>11 міс.</option>
                    <option value={12}>12 міс.</option>
                  </Input>
                )}
              />
              {errors.expire && <FormFeedback>Поле заповнено невірно</FormFeedback>}
            </Col>

            <Col xs={12} className='text-center mt-1 pt-50'>
              <Button type='submit' className='me-1' color='primary'>
                Додати
              </Button>
            </Col>
          </Row>
        </ModalBody>
      </Modal>

    </Fragment>
  )
}

export default CreateLessonsPackModal