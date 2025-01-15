import moment from 'moment'
import classnames from 'classnames'
import React, { Fragment, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

import useApi from '@src/api'

import { Card, CardBody, Row, Col, Badge, Progress, Button, InputGroup, Input, Label } from 'reactstrap'
import StudentsModal from './studentsModal'

const MySwal = withReactContent(Swal)

const PlatformPlans = ({ store }) => {
  const [studentsCount, setStudentsCount] = useState(1)
  const [period, setPeriod] = useState(1)
  const [isChangeStudentsModalOpened, setIsChangeStudentsModalOpened] = useState(false)

  useEffect(() => {
    if (store && store.settings && store.settings.studentsCount) {
      setStudentsCount(store.settings.studentsCount)
    }
  }, [store.settings])

  const onDeactivateStudents = () => {
    MySwal.fire({
      title: 'Ви впевнені, що хочете зменшити кількість?',
      text: "Увага! Всі студенти будуть переведені в статус 'Деактивовані'!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Так, продовжити!',
      cancelButtonText: 'Відміна',
      customClass: {
        confirmButton: 'btn btn-primary',
        cancelButton: 'btn btn-outline-danger ms-1'
      },
      buttonsStyling: false
    }).then(function (result) {
      if (result.value) {
        useApi.schoolAdminSchoolSettingsStudentsDeactivate({})
        .then((response) => {
          if (response.data.success) {
            toast.success('Студентів успішно деактивовано', {
              duration: 5000
            })
  
            setTimeout(() => {
              window.location.reload()
            }, 1000)
          } else {
            toast.error('Щось пішло не так... Спробуйте ще раз.', {
              duration: 5000
            })
          }
        })
        .catch((err) => {
          toast.error(err?.response?.data?.message || err, {
            duration: 5000
          })
        })
      }
    })
  }

  const renderMyPlatformPlan = (plan) => {
    if (!plan) {
      return null
    }

    return (
      <Fragment>
        <h2>Мій актуальний тариф</h2>
        <Card>
          <CardBody className='my-2 py-25'>
            <Row>
              <Col md='6'>
                <div className='mb-2 pb-50'>
                  <h5>
                    {plan.platformPlan.name || ''}
                  </h5>
                  <span>{plan.platformPlan.description || ''}</span>
                </div>
                <div className='mb-2 mb-md-1'>
                  <h5>
                  {plan.platformPlan.price} {'UAH за студента'}</h5>
                  <span>Діє до {moment(plan.expiredAt).format('DD.MM.YYYY')}</span>
                </div>
              </Col>
              <Col md='6'>
                <div className='plan-statistics pt-1'>
                  <div className='d-flex justify-content-between'>
                    <h5 className='fw-bolder'>Ліміт студентів</h5>
                    <h5 className='fw-bolder'>{store.settings.studentsCount || ''} із {plan.studentsLimit}</h5>
                  </div>
                  <Progress className='mb-50' value={store.settings.studentsCount / plan.studentsLimit * 100} />
                </div>
              </Col>
              <Col xs='12'  lg='12' sm='12'>
                <Col className='mb-1' xs='3' lg='3' sm='3'>
                  <Label className='form-label' for='term'>Термін</Label>
                  <Input
                    type='select' 
                    name='duration' 
                    id='duration' 
                    placeholder='Термін' 
                    value={period}
                    onChange={(e) => {
                      setPeriod(e.target.value)
                    }}
                  >
                    <option value={1}>1 місяць</option>
                    <option value={2}>2 місяці</option>
                    <option value={3}>3 місяці</option>
                    <option value={6}>6 місяців</option>
                    <option value={12}>1 рік</option>
                    <option value={24}>2 роки</option>
                  </Input>
                </Col>
             </Col>
             <Col xs='12'>
              <Col className='mb-1' xs='6'>
                <div className='mt-2 mb-2 mb-md-1'>
                  <h5>Загальна вартість: {plan.studentsLimit * plan.platformPlan.price * period} UAH</h5>
                  <span>{plan.studentsLimit * plan.platformPlan.price} UAH / місяць</span>
                </div>
                <Button color='primary' className='me-1 mt-1' onClick={orderOld(plan.platformPlan.id)}>
                  Продовжити дію
                </Button>
                <Button color='primary' className='me-1 mt-1' onClick={() => setIsChangeStudentsModalOpened(true)}>
                  Змінити кількість студентів
                </Button>
                <Button color='primary' className='me-1 mt-1' onClick={onDeactivateStudents}>
                  Деактивувати студентів
                </Button>
                </Col>
             </Col>
             
            </Row>
          </CardBody>
        </Card>
      </Fragment>
    )
  }

  const renderPlan = (plan) => {
    return (
      <Fragment>
        <Card>
          <CardBody className='my-2 py-25'>
            <Row>
              <Col md='12'>
                <div className='mb-2 pb-50'>
                  <h5>
                    {plan.name || ''}
                  </h5>
                  <span>{plan.description || ''}</span>
                </div>
                <div className='mb-2 mb-md-1'>
                  <h5>{plan.price} {'UAH за студента'}</h5>
                  <span></span>
                </div>
              </Col>
              
             <Col xs='12'  lg='12' sm='12'>
                <Col className='mb-1' xs='3' lg='3' sm='3'>
                  <Label className='form-label' for='studentsCount'>Кількість студентів</Label>
                  <Input
                    id='studentsCount' 
                    type='number'
                    value={studentsCount}
                    onChange={(e) => {
                      setStudentsCount(e.target.value)
                    }}
                  />
                </Col>
                <Col className='mb-1' xs='3' lg='3' sm='3'>
                  <Label className='form-label' for='term'>Термін</Label>
                  <Input
                    type='select' 
                    name='duration' 
                    id='duration' 
                    placeholder='Термін' 
                    value={period}
                    onChange={(e) => {
                      setPeriod(e.target.value)
                    }}
                  >
                    <option value={1}>1 місяць</option>
                    <option value={2}>2 місяці</option>
                    <option value={3}>3 місяці</option>
                    <option value={6}>6 місяців</option>
                    <option value={12}>1 рік</option>
                    <option value={24}>2 роки</option>
                  </Input>
                </Col>
             </Col>
             <Col xs='12'>
              <Col className='mb-1' xs='3'>
                <div className='mt-2 mb-2 mb-md-1'>
                  <h5>Загальна вартість: {studentsCount * plan.price * period} UAH</h5>
                  <span>{studentsCount * plan.price} UAH / місяць</span>
                </div>
                <Button color='primary' className='me-1 mt-1' onClick={orderNew(plan.id)}>
                  Замовити
                </Button>
                </Col>
             </Col>
            </Row>
          </CardBody>
        </Card>
      </Fragment>
    )
  }

  const orderNew = (planId) => {
    return () => {
      MySwal.fire({
        title: 'Ви впевнені, що хочете перейти на даний тариф?',
        text: "Ваш актуальниий тариф буде анульовано!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Так, перейти!',
        cancelButtonText: 'Відміна',
        customClass: {
          confirmButton: 'btn btn-primary',
          cancelButton: 'btn btn-outline-danger ms-1'
        },
        buttonsStyling: false
      }).then(function (result) {
        if (result.value) {
          useApi.schoolAdminPayPlatformPlan({
            planId,
            term: period,
            count: studentsCount
          })
          .then((response) => {
            if (response.data.success) {
              toast.success('Тариф успішно замовлено', {
                duration: 5000
              })
    
              setTimeout(() => {
                window.location.reload()
              }, 1000)
            } else {
              if (response.data.notEnoughMoney) {
                toast.error('Недостатньо коштів на балансі. Поповніть свій баланс.', {
                  duration: 5000
                })
              } else {
                toast.error('Щось пішло не так... Спробуйте ще раз.', {
                  duration: 5000
                })
                
              }
            
            }
          })
          .catch((err) => {
            toast.error(err?.response?.data?.message || err, {
              duration: 5000
            })
          })
        }
      })
    }
  }

  const orderOld = (planId) => {
    return () => {
      useApi.schoolAdminPayPlatformPlan({
        planId,
        term: period,
        count: studentsCount
      })
      .then((response) => {
        if (response.data.success) {
          toast.success('Тариф успішно замовлено', {
            duration: 5000
          })

          setTimeout(() => {
            window.location.reload()
          }, 1000)
        } else {
          if (response.data.notEnoughMoney) {
            toast.error('Недостатньо коштів на балансі. Поповніть свій баланс.', {
              duration: 5000
            })
          } else {
            toast.error('Щось пішло не так... Спробуйте ще раз.', {
              duration: 5000
            })
            
          }
        
        }
      })
      .catch((err) => {
        toast.error(err?.response?.data?.message || err, {
          duration: 5000
        })
      })
    }
  }

  return (
    <Fragment>
      
    {renderMyPlatformPlan(store.settings.account.platformPlan)}
    {store.settings.platformPlans.length > 0 && (<h2>Доступні тарифи</h2>)}
    <div className='app-user-list'>
      {store.settings.platformPlans.map((plan) => renderPlan(plan))}
    </div>
    <StudentsModal
      opened={isChangeStudentsModalOpened} 
      closeModal={() => setIsChangeStudentsModalOpened(false)} 
      studentsCount={studentsCount}
      activePlan={store.settings.account.platformPlan || null}
    />
  </Fragment>
  )
}

export default PlatformPlans