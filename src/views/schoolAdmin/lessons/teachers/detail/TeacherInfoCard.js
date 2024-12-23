import Avatar from '@components/avatar'
import { Fragment, useEffect, useState } from 'react'
import { Row, Col, Card, Form, CardBody, Button, Badge, Modal, Input, Label, ModalBody, ModalHeader } from 'reactstrap'
import { useNavigate } from 'react-router-dom'

import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import toast from 'react-hot-toast'
import Select from 'react-select'
import { useForm, Controller } from 'react-hook-form'

import useApi from '@src/api'

// ** Styles
import '@styles/react/libs/react-select/_react-select.scss'
import { useDispatch } from 'react-redux'

import { selectThemeColors } from '@utils'
import { getLessonsTeacher } from './store'

const statusColors = {
  active: 'light-success',
  pending: 'light-warning',
  not_active: 'light-secondary'
}

const statusOptions = [
  { value: 'active', label: 'Активний' },
  { value: 'not_active', label: 'Неактивний' }
]

const MySwal = withReactContent(Swal)

const TeacherInfoCard = ({ teacher }) => {
  const navigate = useNavigate()
  const [show, setShow] = useState(false)
  const dispatch = useDispatch()

  const {
    reset,
    control,
    setError,
    handleSubmit,
    formState: { errors },
    setValue
  } = useForm({
    defaultValues: {
      email: teacher.email,
      role: teacher.role,
      lastName: teacher.lastName,
      firstName: teacher.firstName,
      balance: 0,
      status: teacher.status
    }
  })

  useEffect(() => {
    handleReset()
  }, [teacher])

  const renderTeacherImg = () => {
    if (teacher !== null && teacher.avatar) {
      return (
        <img
          height='110'
          width='110'
          alt='user-avatar'
          src={teacher.avatar.originalUrl}
          className='img-fluid rounded mt-3 mb-2'
        />
      )
    } else {
      return (
        <Avatar
          initials
          color={'light-primary'}
          className='rounded mt-3 mb-2'
          content={`${teacher.firstName} ${teacher.lastName}`}
          contentStyles={{
            borderRadius: 0,
            fontSize: 'calc(48px)',
            width: '100%',
            height: '100%'
          }}
          style={{
            height: '110px',
            width: '110px'
          }}
        />
      )
    }
  }

  const onSubmit = data => {
   
    useApi
      .schoolAdminUpdateTeacher(teacher.id, data)
      .then(() => {
        dispatch(getLessonsTeacher(teacher.id))
        setShow(false)
        toast.success('Успішно оновлено', {
          duration: 5000
        })
      })
      .catch(err => {
        toast.error(err.response.data.message || err, {
          duration: 5000
        })
      })
  }

  const handleReset = () => {
    reset({
      email: teacher.email,
      role: teacher.role,
      lastName: teacher.lastName,
      firstName: teacher.firstName,
      balance: 0,
      status: teacher.status
    })
  }

  const handleDeleteClick = () => {
    return MySwal.fire({
      title: 'Ви впевнені, що хочете видалити?',
      text: "Дану операцію не можна буде відмінити!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Так, видалити користувача!',
      cancelButtonText: 'Відміна',
      customClass: {
        confirmButton: 'btn btn-primary',
        cancelButton: 'btn btn-outline-danger ms-1'
      },
      buttonsStyling: false
    }).then(function (result) {
      if (result.value) {
        useApi
          .schoolAdminDeleteTeacher(teacher.id)
          .then(() => {
            MySwal.fire({
              icon: 'success',
              title: 'Успіх!',
              text: 'Користувача було успішно видалено.',
              customClass: {
                confirmButton: 'btn btn-success'
              }
            }).then(() => {
              navigate('/lessons/teachers')
            })
          })
          .catch(err => {
            toast.error(err.response.data.message || err, {
              duration: 5000
            })
          })
      }
    })
  }

  return (
    <Fragment>
      <Card>
        <CardBody>
          <div className='user-avatar-section'>
            <div className='d-flex align-items-center flex-column'>
              {renderTeacherImg()}
              <div className='d-flex flex-column align-items-center text-center'>
                <div className='user-info'>
                  <h4>{teacher !== null ? `${teacher.firstName} ${teacher.lastName}` : 'N/A'}</h4>
                </div>
              </div>
            </div>
          </div>
          <div className='d-flex justify-content-around my-2 pt-75'>
            
          </div>
          <h4 className='fw-bolder pb-50 mb-1'>Основна інформація</h4>
          <div className='info-container'>
            {teacher !== null ? (
              <ul className='list-unstyled'>
                <li className='mb-75'>
                  <span className='fw-bolder me-25'>Повне ім'я:</span>
                  <span>{teacher.firstName} {teacher.lastName}</span>
                </li>
                <li className='mb-75'>
                  <span className='fw-bolder me-25'>Email:</span>
                  <span>{teacher.email}</span>
                </li>
                <li className='mb-75'>
                  <span className='fw-bolder me-25'>Статус:</span>
                  <Badge className='text-capitalize' color={statusColors[teacher.status]}>
                  {statusOptions.find(so => so.value === teacher.status)?.label}
                  </Badge>
                </li>
                {
                  teacher.mark > 0 && (
                    <li className='mb-75'>
                      <span className='fw-bolder me-25'>Рейтинг:</span>
                      <span><b>{teacher.mark} / 5</b></span>
                    </li>
                  )
                }
              </ul>
            ) : null}
          </div>
          <div className='d-flex justify-content-center pt-2'>
            <Button color='primary' onClick={() => setShow(true)}>
              Редагувати
            </Button>
            <Button className='ms-1' color='danger' outline onClick={handleDeleteClick}>
              Видалити
            </Button>
          </div>
        </CardBody>
      </Card>
      <Modal isOpen={show} toggle={() => setShow(!show)} className='modal-dialog-centered modal-lg'>
        <ModalHeader className='bg-transparent' toggle={() => setShow(!show)}></ModalHeader>
        <ModalBody className='px-sm-5 pt-50 pb-5'>
          <div className='text-center mb-2'>
            <h1 className='mb-1'>Редагування користувача</h1>
            <p></p>
          </div>
          <Form onSubmit={handleSubmit(onSubmit)}>
            <Row className='gy-1 pt-75'>
              <Col md={6} xs={12}>
                <Label className='form-label' for='firstName'>
                  Ім'я
                </Label>
                <Controller
                  defaultValue=''
                  control={control}
                  id='firstName'
                  name='firstName'
                  render={({ field }) => (
                    <Input {...field} id='firstName' placeholder='John' invalid={errors.firstName && true} />
                  )}
                />
              </Col>
              <Col md={6} xs={12}>
                <Label className='form-label' for='lastName'>
                  Прізвище
                </Label>
                <Controller
                  defaultValue=''
                  control={control}
                  id='lastName'
                  name='lastName'
                  render={({ field }) => (
                    <Input {...field} id='lastName' placeholder='Doe' invalid={errors.lastName && true} />
                  )}
                />
              </Col>
              <Col xs={12}>
                <Label className='form-label' for='email'>
                  Email
                </Label>
                <Controller
                  defaultValue=''
                  control={control}
                  id='email'
                  name='email'
                  render={({ field }) => (
                    <Input {...field} id='email' placeholder='doe@school.ua' invalid={errors.email && true} />
                  )}
                />
              </Col>
              <Col md={6} xs={12}>
                <Label className='form-label' for='status'>
                  Статус
                </Label>
                <Select
                  id='status'
                  isClearable={false}
                  className='react-select'
                  classNamePrefix='select'
                  options={statusOptions}
                  theme={selectThemeColors}
                  defaultValue={statusOptions[statusOptions.findIndex(i => i.value === teacher.status)]}
                  onChange={(e) => {
                    setValue('status', e.value)
                  }}
                />
              </Col>
              <Col md={6} xs={12} style={{ visibility: 'hidden'}}>
                <Label className='form-label' for='balance'>
                  Баланс
                </Label>
                <Controller
                  defaultValue=''
                  control={control}
                  id='balance'
                  name='balance'
                  render={({ field }) => (
                    <Input {...field} id='balance' type='number' placeholder='0' invalid={errors.balance && true} />
                  )}
                />
              </Col>
              <Col xs={12} className='text-center mt-2 pt-50'>
                <Button type='submit' className='me-1' color='primary'>
                  Зберегти
                </Button>
                <Button
                  type='reset'
                  color='secondary'
                  outline
                  onClick={() => {
                    handleReset()
                    setShow(false)
                  }}
                >
                  Відмінити
                </Button>
              </Col>
            </Row>
          </Form>
        </ModalBody>
      </Modal>
    </Fragment>
  )
}

export default TeacherInfoCard
