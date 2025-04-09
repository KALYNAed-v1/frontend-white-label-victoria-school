import { Fragment, useEffect } from 'react'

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

const CreateLessonDurationModal = (props) => {
  const show = props.show || false
  const settings = props.settings || null
  const durations = props.durations || []

  const {
    control,
    //setError,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({})

  const resetDefaultDuration = () => {
    reset({
      duration: settings
      ?.settings
      ?.account
      ?.lessonsDuration
      ?.filter((ld) => {
        return durations.find((df) => parseInt(df.duration) === parseInt(ld)) === undefined
      })[0] || ''
    })
  }

  useEffect(() => {
    resetDefaultDuration()
  }, [props.settings, durations])

  const addDuration = (data) => {
    props.addDuration(parseInt(data.duration))
    resetDefaultDuration()
    props.closeModal()
  }

  return (
    <Fragment>
      <Modal isOpen={show} toggle={props.closeModal} className='modal-dialog-centered modal-sm'>
        <ModalHeader className='bg-transparent' toggle={props.closeModal}></ModalHeader>
        <ModalBody className='px-sm-5 mx-50 pb-5'>
          <div className='text-center mb-2'>
            <h1 className='mb-1'>Нова трив. уроку</h1>
          </div>

          <Row tag='form' className='gy-1 pt-75' onSubmit={handleSubmit(addDuration)}>
            <Col xs={12}>
              <Label className='form-label' for='duration'>
                Трив. уроку
              </Label>
              <Controller
                name='duration'
                control={control}
                render={({ field }) => (
                  <Input {...field} type='select' name='duration' id='duration' placeholder='Трив. уроку' invalid={errors.duration && true}>
                    {
                      settings
                        ?.settings
                        ?.account
                        ?.lessonsDuration
                        ?.filter((ld) => {
                          return durations.find((df) => parseInt(df.duration) === parseInt(ld)) === undefined
                        })
                        ?.map((ld, i) => (
                          <option value={ld}>{ld} хвилин</option>
                        ))
                    }
                  </Input>
                )}
              />
              {errors.duration && <FormFeedback>Поле заповнено невірно</FormFeedback>}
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

export default CreateLessonDurationModal