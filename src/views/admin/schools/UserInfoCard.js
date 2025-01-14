import moment from 'moment'
// ** React Imports
import { useState, Fragment, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
// ** Reactstrap Imports
import { Row, Col, Card, Form, CardBody, Button, Badge, Modal, Input, Label, ModalBody, ModalHeader } from 'reactstrap'

// ** Third Party Components
import Swal from 'sweetalert2'
import { useForm, Controller } from 'react-hook-form'
import withReactContent from 'sweetalert2-react-content'
import Flatpickr from 'react-flatpickr'

// ** Custom Components
import Avatar from '@components/avatar'

import useApi from '@src/api'

// ** Styles
import '@styles/react/libs/react-select/_react-select.scss'
import '@styles/react/libs/flatpickr/flatpickr.scss'
import { useDispatch } from 'react-redux'

import { getUser } from './store'
import toast from 'react-hot-toast'

const MySwal = withReactContent(Swal)

const UserInfoCard = ({ selectedSchool, platformPlans }) => {
  // ** State
  const [show, setShow] = useState(false)
  const [platformPlan, setSetPlatformPlan] = useState(null)
  const [studentsLimit, setStudentsLimit] = useState(0)
  const [expiredAt, setExpiredAt] = useState(null)
  const [canCopyFromKalynaAcademy, setCanCopyFromKalynaAcademy] = useState(false)
  
  const dispatch = useDispatch()
  const navigate = useNavigate()

  // ** Hook
  const {
    reset,
    control,
    setError,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      name: selectedSchool.name,
      key: selectedSchool.key,
      balance: (selectedSchool.balance / 100).toFixed(2)
    }
  })

  useEffect(() => {
    if (selectedSchool) {
      handleReset()

      if (selectedSchool.platformPlan) {
        setSetPlatformPlan(selectedSchool.platformPlan.platformPlan.id)
        setStudentsLimit(selectedSchool.platformPlan.studentsLimit)
        setExpiredAt(selectedSchool.platformPlan.expiredAt)
      }
    }
  }, [selectedSchool])

  // ** render user img
  const renderUserImg = () => {
    if (selectedSchool !== null && selectedSchool.avatar) {
      return (
        <img
          height='110'
          width='110'
          alt='user-avatar'
          src={selectedSchool.avatar}
          className='img-fluid rounded mt-3 mb-2'
        />
      )
    } else {
      return (
        <Avatar
          initials
          color={selectedSchool.avatarColor || 'light-primary'}
          className='rounded mt-3 mb-2'
          content={`${selectedSchool.name}`}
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
    data.platformPlan = platformPlan
    data.studentsLimit = studentsLimit
    data.expiredAt = expiredAt
    data.canCopyFromKalynaAcademy = canCopyFromKalynaAcademy

    useApi
    .adminUpdateSchool(selectedSchool.id, data)
    .then(() => {
      dispatch(getUser(selectedSchool.id))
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
    setCanCopyFromKalynaAcademy(selectedSchool.canCopyFromKalynaAcademy)
    reset({
      name: selectedSchool.name,
      key: selectedSchool.key,
      balance: (selectedSchool.balance / 100).toFixed(2)
    })
  }

  const handleDeleteClick = () => {
    return MySwal.fire({
      title: 'Ви впевнені, що хочете видалити?',
      text: "Дану операцію не можна буде відмінити!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Так, видалити школу!',
      cancelButtonText: 'Відміна',
      customClass: {
        confirmButton: 'btn btn-primary',
        cancelButton: 'btn btn-outline-danger ms-1'
      },
      buttonsStyling: false
    }).then(function (result) {
      if (result.value) {
        useApi
          .adminDeleteSchool(selectedSchool.id)
          .then(() => {
            MySwal.fire({
              icon: 'success',
              title: 'Успіх!',
              text: 'Школу було успішно видалено.',
              customClass: {
                confirmButton: 'btn btn-success'
              }
            }).then(() => {
              navigate('/schools')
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
                  <h4>{selectedSchool !== null ? `${selectedSchool.name}` : 'Eleanor Aguilar'}</h4>
                  {selectedSchool !== null ? (
                    <Badge color={'light-info'} className='text-capitalize'>
                      {selectedSchool.key}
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
            {selectedSchool !== null ? (
              <ul className='list-unstyled'>
                <li className='mb-75'>
                  <span className='fw-bolder me-25'>Назва:</span><br/>
                  <span>{selectedSchool.name}</span>
                </li>
                <li className='mb-75'>
                  <span className='fw-bolder me-25'>Псевдонім:</span><br/>
                  <span>{selectedSchool.key}</span>
                </li>
                <li className='mb-75'>
                  <span className='fw-bolder me-25'>Дата реєстрації:</span><br/>
                  <span>{moment(selectedSchool.createdAt).format('YYYY-MM-DD HH:mm:ss')}</span>
                </li>
                <li className='mb-75'>
                  <span className='fw-bolder me-25'>Студенти:</span><br/>
                  <span>{selectedSchool.studentsCount}</span>
                </li>
                <li className='mb-75'>
                  <span className='fw-bolder me-25'>Баланс:</span><br/>
                  <span>{ (selectedSchool.balance / 100).toFixed(2) } UAH</span>
                </li>
                <li className='mb-75'>
                  <span className='fw-bolder me-25'>Ост. поповнення балансу:</span><br/>
                  <span>{selectedSchool.lastPaymentAmount} UAH</span>
                </li>
                <li className='mb-75'>
                  <span className='fw-bolder me-25'>Ост. поповнення балансу:</span><br/>
                  <span>{`${moment(selectedSchool.lastPaymentAt).isValid() ? moment(selectedSchool.lastPaymentAt).format('YYYY-MM-DD HH:mm') : '-'}`}</span>
                </li>
                {selectedSchool.platformPlan && (
                  <Fragment>
                    <li className='mb-75'>
                      <span className='fw-bolder me-25'>Тарифний план:</span><br/>
                      <span>{selectedSchool.platformPlan.platformPlan.name}</span>
                    </li>
                    <li className='mb-75'>
                      <span className='fw-bolder me-25'>Ліміт студентів:</span><br/>
                      <span>{selectedSchool.platformPlan.studentsLimit}</span>
                    </li>
                    <li className='mb-75'>
                      <span className='fw-bolder me-25'>Тариф діє до:</span><br/>
                      <span>{moment(selectedSchool.platformPlan.expiredAt).format('DD.MM.YYYY HH:mm:ss')}</span>
                    </li>
                  </Fragment>
                )}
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
            <h1 className='mb-1'>Редагування школи</h1>
            <p></p>
          </div>
          <Form onSubmit={handleSubmit(onSubmit)}>
            <Row className='gy-1 pt-75'>
              <Col md={6} xs={12}>
                <Label className='form-label' for='name'>
                  Назва
                </Label>
                <Controller
                  defaultValue=''
                  control={control}
                  id='name'
                  name='name'
                  render={({ field }) => (
                    <Input {...field} id='name' placeholder='John' invalid={errors.name && true} />
                  )}
                />
              </Col>
              <Col md={6} xs={12}>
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
              <Col md={12} xs={12}>
                <Label className='form-label' for='balance'>
                  Тарифний план
                </Label>
                <Input
                    type='select' 
                    name='duration' 
                    id='duration' 
                    placeholder='Тарифний план' 
                    value={platformPlan}
                    onChange={(e) => {
                      setSetPlatformPlan(e.target.value)
                    }}
                  >
                    {platformPlans.map((pp) => (
                      <option value={pp.id}>{pp.name} ({pp.price} UAH)</option>
                    ))}
                  </Input>
              </Col>
              <Col md={6} xs={12}>
                <Label className='form-label' for='balance'>
                  Ліміт студентів
                </Label>
                <Input
                    type='number' 
                    name='studentsLimit' 
                    id='studentsLimit' 
                    placeholder='Ліміт студентів' 
                    value={studentsLimit}
                    onChange={(e) => {
                      setStudentsLimit(e.target.value)
                    }}
                  />
              </Col>
              <Col md={6} xs={12}>
                <Label className='form-label' for='balance'>
                  Діє до
                </Label>
                  <Flatpickr
                    required
                    id='startDate'
                    name='startDate'
                    className='form-control'
                    onChange={date => setExpiredAt(date[0])}
                    value={expiredAt}
                    options={{
                      enableTime: false,
                      dateFormat: 'Y-m-d',
                    }}
                  />
              </Col>
              <Col xs={12}>
                <div className='form-check form-switch'>
                  <Input
                    type='switch' 
                    id={`is-kalyna-academy-can-copy`}
                    name={`canCopyFromKalynaAcademy`}
                    checked={canCopyFromKalynaAcademy}
                    onChange={(e) => {
                      setCanCopyFromKalynaAcademy(e.target.checked)
                    }}
                  />
                    <Label for={`is-kalyna-academy-can-copy`} className='form-check-label'>
                      Школа може копіювати матеріали з Kalyna Academy?
                    </Label>
                  </div>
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

export default UserInfoCard
