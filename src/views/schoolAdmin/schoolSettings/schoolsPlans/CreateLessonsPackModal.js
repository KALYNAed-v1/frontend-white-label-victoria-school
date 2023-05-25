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

const CreateLessonsPackModal = (props) => {
  const show = props.show || false

  const {
    control,
    //setError,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({})

  const addDuration = (data) => {
    props.addPack(
      props.selectedDuration,
      parseInt(data.count),
      parseFloat(data.amount),
      parseInt(data.expire.replace(' міс.'))
    )
    reset({})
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

            <Col xs={12}>
              <Label className='form-label' for='expire'>
                Термін дії:
              </Label>
              <Controller
                name='expire'
                control={control}
                render={({ field }) => (
                  <Input {...field} type='select' name='expire' id='expire' placeholder='Трив. уроку' invalid={errors.expire && true}>
                    <option>1 міс.</option>
                    <option>2 міс.</option>
                    <option>3 міс.</option>
                    <option>4 міс.</option>
                    <option>5 міс.</option>
                    <option>6 міс.</option>
                    <option>7 міс.</option>
                    <option>8 міс.</option>
                    <option>9 міс.</option>
                    <option>10 міс.</option>
                    <option>11 міс.</option>
                    <option>12 міс.</option>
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