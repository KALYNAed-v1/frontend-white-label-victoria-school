import { Fragment, useEffect } from 'react'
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

import toast from 'react-hot-toast'
import { useForm, Controller } from 'react-hook-form'
import useApi from '@src/api'

const defaultValues = {
  name: '',
  description: ''
}

const CopyCourseModal = ({ selectedCourse, closeModal }) => {
  const show = selectedCourse !== null

  // ** Hooks
  const {
    control,
    //setError,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm({ defaultValues })

  useEffect(() => {
    if (selectedCourse) {
      setValue('name', selectedCourse.name)
      setValue('description', selectedCourse.description)
    }
  }, [selectedCourse])

  const onSubmit = data => {
    data.courseId = selectedCourse.id

    useApi
      .schoolAdminCoursesCopy(data)
      .then(res => {
        closeModal()
        setTimeout(() => {
          window.location.href = `/courses/${res.data.data.id}`
        }, 50)
      })
      .catch(err => {
        toast.error(err.response.data.message || err, {
          duration: 5000
        })
      })
  }

  return (
    <Fragment>
      <Modal isOpen={show} toggle={closeModal} className='modal-dialog-centered modal-lg'>
        <ModalHeader className='bg-transparent' toggle={closeModal}></ModalHeader>
        <ModalBody className='px-sm-5 mx-50 pb-5'>
          <div className='text-center mb-2'>
            <h1 className='mb-1'>Копіювання курсу</h1>
          </div>
          <Row tag='form' className='gy-1 pt-75' onSubmit={handleSubmit(onSubmit)}>
            <Col xs={12}>
              <Label className='form-label' for='name'>
                Назва курсу
              </Label>
              <Controller
                name='name'
                control={control}
                render={({ field }) => (
                  <Input {...field} id='name' placeholder='Введіть назву курсу' invalid={errors.name && true} />
                )}
              />
              {errors.name && <FormFeedback>Поле заповнено невірно</FormFeedback>}
            </Col>
            <Col xs={12}>
              <Label className='form-label' for='description'>
                Опис курсу:
              </Label>
              <Controller
                name='description'
                control={control}
                render={({ field }) => (
                  <Input {...field} type='textarea' id='description' rows='5' placeholder='Введіть опис курсу' invalid={errors.description && true} />
                )}
              />
              
            </Col>
            
            <Col xs={12} className='text-center mt-2 pt-50'>
              <Button type='submit' className='me-1' color='primary'>
                Продовжити
              </Button>
              <Button type='reset' color='secondary' outline onClick={closeModal}>
                Відмінити
              </Button>
            </Col>
          </Row>
        </ModalBody>
      </Modal>
    </Fragment>
  )
}

export default CopyCourseModal
