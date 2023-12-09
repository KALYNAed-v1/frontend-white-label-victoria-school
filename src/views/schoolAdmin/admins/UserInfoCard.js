// ** React Imports
import { useState, Fragment, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
// ** Reactstrap Imports
import { Row, Col, Card, Form, CardBody, Button, Badge, Modal, Input, Label, ModalBody, ModalHeader, ListGroup, ListGroupItem } from 'reactstrap'

// ** Third Party Components
import Swal from 'sweetalert2'
import Select from 'react-select'
import { useForm, Controller } from 'react-hook-form'
import withReactContent from 'sweetalert2-react-content'

// ** Custom Components
import Avatar from '@components/avatar'

// ** Utils
import { selectThemeColors } from '@utils'

import useApi from '@src/api'

// ** Styles
import '@styles/react/libs/react-select/_react-select.scss'
import { useDispatch } from 'react-redux'

import { getUser } from './store'
import toast from 'react-hot-toast'

// const roleColors = {
//   editor: 'light-info',
//   admin: 'light-danger',
//   author: 'light-warning',
//   maintainer: 'light-success',
//   subscriber: 'light-primary'
// }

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

const UserInfoCard = ({ selectedUser, permissions }) => {
  // ** State
  const [show, setShow] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [userPermissions, setUserPermissions] = useState(permissions.map((p) => {
    const userPermission = selectedUser.permissions.find(up => up.permission.id === p.id)

    return {
      key: p.key,
      value: !!userPermission
    }
  }))

  // ** Hook
  const {
    reset,
    control,
    setError,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      email: selectedUser.email,
      role: selectedUser.role,
      lastName: selectedUser.lastName,
      firstName: selectedUser.firstName,
      balance: (selectedUser.balance / 100).toFixed(2)
    }
  })

  useEffect(() => {

    if (selectedUser) {
      reset({
        email: selectedUser.email,
        role: selectedUser.role,
        lastName: selectedUser.lastName,
        firstName: selectedUser.firstName,
        balance: (selectedUser.balance / 100).toFixed(2)
      })

      setUserPermissions(permissions.map((p) => {
        const userPermission = selectedUser.permissions.find(up => up.permission.id === p.id)
    
        return {
          key: p.key,
          value: !!userPermission
        }
      }))
    }
    

  }, [selectedUser])

  // ** render user img
  const renderUserImg = () => {
    if (selectedUser !== null && selectedUser.avatar) {
      return (
        <img
          height='110'
          width='110'
          alt='user-avatar'
          src={selectedUser.avatar}
          className='img-fluid rounded mt-3 mb-2'
        />
      )
    } else {
      return (
        <Avatar
          initials
          color={selectedUser.avatarColor || 'light-primary'}
          className='rounded mt-3 mb-2'
          content={`${selectedUser.firstName} ${selectedUser.lastName}`}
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
    if (Object.values(data).every(field => field.length > 0)) {
      data.permissions = userPermissions

      useApi
        .schoolAdminUpdateAdmin(selectedUser.id, data)
        .then(() => {
          dispatch(getUser(selectedUser.id))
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
    } else {
      for (const key in data) {
        if (data[key].length === 0) {
          setError(key, {
            type: 'manual'
          })
        }
      }
    }
  }

  const handleReset = () => {
    reset({
      email: selectedUser.email,
      role: selectedUser.role,
      lastName: selectedUser.lastName,
      firstName: selectedUser.firstName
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
          .schoolAdminDeleteAdmin(selectedUser.id)
          .then(() => {
            MySwal.fire({
              icon: 'success',
              title: 'Успіх!',
              text: 'Користувача було успішно видалено.',
              customClass: {
                confirmButton: 'btn btn-success'
              }
            }).then(() => {
              navigate('/users/admins')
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
              {renderUserImg()}
              <div className='d-flex flex-column align-items-center text-center'>
                <div className='user-info'>
                  <h4>{selectedUser !== null ? `${selectedUser.firstName} ${selectedUser.lastName}` : 'Eleanor Aguilar'}</h4>
                  {selectedUser !== null ? (
                    <Badge color={'light-info'} className='text-capitalize'>
                      {selectedUser.role}
                    </Badge>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
          <div className='d-flex justify-content-around my-2 pt-75'>
            
          </div>
          <h4 className='fw-bolder border-bottom pb-50 mb-1'>Основна інформація</h4>
          <div className='info-container'>
            {selectedUser !== null ? (
              <ul className='list-unstyled'>
                <li className='mb-75'>
                  <span className='fw-bolder me-25'>Повне ім'я:</span>
                  <span>{selectedUser.firstName} {selectedUser.lastName}</span>
                </li>
                <li className='mb-75'>
                  <span className='fw-bolder me-25'>Email:</span>
                  <span>{selectedUser.email}</span>
                </li>
                <li className='mb-75'>
                  <span className='fw-bolder me-25'>Статус:</span>
                  <Badge className='text-capitalize' color={statusColors[selectedUser.status]}>
                    {selectedUser.status}
                  </Badge>
                </li>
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
                  defaultValue={statusOptions[statusOptions.findIndex(i => i.value === selectedUser.status)]}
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
                    <Input {...field} id='balance' type='hidden' placeholder='0' invalid={errors.balance && true} />
                  )}
                />
              </Col>
              {permissions && permissions.length > 0 && (
                <Col xs={12}>
                  <Label className='form-label' for='balance'>
                    Права доступу
                  </Label>
                  <ListGroup flush>
                    {permissions.map((permission) => (
                      <ListGroupItem className='d-flex'>
                        <div className='form-check form-switch'>
                        <Input
                          type='switch' 
                          defaultChecked={selectedUser.permissions.find(p => p.id === permission.id)}
                          id={`switch-permission=${permission.key}`}
                          name={`permissions[${permission.key}]`}
                          checked={userPermissions.find(up => up.key === permission.key).value}
                          onChange={(e) => {
                            setUserPermissions(
                              userPermissions.map((up) => {
                                if (up.key === permission.key) {
                                  return {
                                    key: permission.key,
                                    value: e.target.checked
                                  }
                                }

                                return up
                              })
                            )
                          }}
                        />
                          <Label for={`switch-permission=${permission.key}`} className='form-check-label'>
                            {permission.name.uk}
                          </Label>
                        </div>
                        </ListGroupItem>
                    ))}
                  </ListGroup>
                </Col>
              )}
              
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

export default UserInfoCard
