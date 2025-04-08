// ** React Imports
import { Fragment, useEffect, useState } from 'react'

// ** Reactstrap Imports
import {
  Row,
  Col,
  Card,
  Label,
  Input,
  Button,
  CardBody,
  CardTitle,
  CardHeader,
  InputGroup
} from 'reactstrap'

import toast from 'react-hot-toast'

import useApi from '@src/api'

const PayBalance = ({ store, selectedPaymentMethod }) => {
  const bankAccount = store.school.paymentGateways.find(pg => pg.paymentGateway.gateway === 'bank-account')
  // const fondy = store.school.paymentGateways.find(pg => pg.paymentGateway.gateway === 'fondy')
  // const wayforpay = store.school.paymentGateways.find(pg => pg.paymentGateway.gateway === 'wayforpay')

  // ** States
  const [paymentMethod, setPaymentMethod] = useState('bankAccount')
  const [amount, setAmount] = useState(1000)
  const [loadingFondyLink, setLoadingFondyLink] = useState(false)
  const [loadingWayforpayLink, setLoadingWayforpayLink] = useState(false)

  useEffect(() => {
    if (selectedPaymentMethod && selectedPaymentMethod === 'bank-account') {
      setPaymentMethod('bank-account')
    }
  }, [selectedPaymentMethod])

  const getWayforpayLink = () => {
    setLoadingWayforpayLink(true)

    useApi.studentGetWayforpayLink(amount)
      .then((response) => {
        if (response.data.success) {
          setTimeout(() => {
            window.location.href = response.data.data.url
          }, 50)
        } else {
          toast.error(response.data.error || 'Щось пішло не так... Спробуйте ще раз.', {
            duration: 5000
          })
        }
      })
      .catch((e) => {
        toast.error('Щось пішло не так... Спробуйте ще раз.', {
          duration: 5000
        })
      })
      .finally(() => {
        setLoadingWayforpayLink(false)
      })
  }

  const getFondyLink = () => {
    setLoadingFondyLink(true)

    useApi.studentGetFondyLink(amount)
      .then((response) => {
        if (response.data.success) {
          setTimeout(() => {
            window.location.href = response.data.data.url
          }, 50)
        } else {
          toast.error(response.data.error || 'Щось пішло не так... Спробуйте ще раз.', {
            duration: 5000
          })
        }
      })
      .catch((e) => {
        toast.error('Щось пішло не так... Спробуйте ще раз.', {
          duration: 5000
        })
      })
      .finally(() => {
        setLoadingFondyLink(false)
      })
  }

  return (
    <Fragment>
      <Card>
        <CardHeader className='border-bottom'>
          <CardTitle tag='h4'>Керування моїм балансом</CardTitle>
        </CardHeader>
        <CardBody className='my-1 py-25'>
          <Row className='gx-4'>
            <Col lg='6'>
              <Row className='gx-2 gy-1'>
                <Col xs={12}>
                  {/*<div className='form-check mb-1'>*/}
                  {/*  <Input*/}
                  {/*    type='radio'*/}
                  {/*    value='card'*/}
                  {/*    id='card-radio'*/}
                  {/*    name='payment-method-radio'*/}
                  {/*    checked={paymentMethod === 'wayforpay'}*/}
                  {/*    disabled={!wayforpay}*/}
                  {/*    onChange={() => setPaymentMethod('wayforpay')}*/}
                  {/*  />*/}
                  {/*  <Label className='form-check-label' for='card-radio'>*/}
                  {/*    Онлайн платіж (WayForPay)*/}
                  {/*  </Label>*/}
                  {/*</div>*/}
                  <div className='form-check mb-1'>
                    <Input
                      type='radio'
                      value='bank-account'
                      id='bank-account-radio'
                      name='payment-method-radio'
                      checked={paymentMethod === 'bank-account'}
                      disabled={!bankAccount}
                      onChange={() => setPaymentMethod('bank-account')}
                    />
                    <Label className='form-check-label' for='bank-account-radio'>
                      Платіж за реквізитами
                    </Label>
                  </div>
                </Col>

                {/*{paymentMethod === 'fondy' && (*/}
                {/*  <Fragment>*/}
                {/*    <Col xs={12}>*/}
                {/*      <Label className='form-label' for='credit-card'>*/}
                {/*        Введіть суму (грн.)*/}
                {/*      </Label>*/}
                {/*      <InputGroup>*/}
                {/*        <Input */}
                {/*          name='amount'*/}
                {/*          id='amount'*/}
                {/*          placeholder='1000.00'*/}
                {/*          type='number'*/}
                {/*          defaultValue={amount}*/}
                {/*          onChange={(e) => {*/}
                {/*            setAmount(e.target.value)*/}
                {/*          }}*/}
                {/*        />*/}
                {/*      </InputGroup>*/}
                {/*    </Col>*/}
                {/*    */}
                {/*    <Col className='mt-2 pt-1' xs={12}>*/}
                {/*      <Button type='submit' className='me-1' color='primary' onClick={getFondyLink} disabled={loadingFondyLink}>*/}
                {/*        Перейти до оплати*/}
                {/*      </Button>*/}
                {/*    </Col>*/}
                {/*  </Fragment>*/}
                {/*)}*/}
                {/*{paymentMethod === 'wayforpay' && (*/}
                {/*  <Fragment>*/}
                {/*    <Col xs={12}>*/}
                {/*      <Label className='form-label' for='credit-card'>*/}
                {/*        Введіть суму (грн.)*/}
                {/*      </Label>*/}
                {/*      <InputGroup>*/}
                {/*        <Input */}
                {/*          name='amount'*/}
                {/*          id='amount'*/}
                {/*          placeholder='1000.00'*/}
                {/*          type='number'*/}
                {/*          defaultValue={amount}*/}
                {/*          onChange={(e) => {*/}
                {/*            setAmount(e.target.value)*/}
                {/*          }}*/}
                {/*        />*/}
                {/*      </InputGroup>*/}
                {/*    </Col>*/}
                {/*    */}
                {/*    <Col className='mt-2 pt-1' xs={12}>*/}
                {/*      <Button type='submit' className='me-1' color='primary' onClick={getWayforpayLink} disabled={loadingWayforpayLink}>*/}
                {/*        Перейти до оплати*/}
                {/*      </Button>*/}
                {/*    </Col>*/}
                {/*  </Fragment>*/}
                {/*)}*/}
                {paymentMethod === 'bank-account' && (
                  <Fragment>
                    <Col xs={12}>
                      <Label className='form-label' for='credit-card'>
                        Розрахунковий рахунок
                      </Label>
                      <InputGroup>
                        <Input 
                          name='IBAN'
                          id='IBAN'
                          type='text'
                          value={bankAccount.settings.IBAN}
                          disabled={true}
                        />
                      </InputGroup>
                    </Col>
                    <Col xs={12}>
                      <Label className='form-label' for='credit-card'>
                        Код ЄДРПОУ
                      </Label>
                      <InputGroup>
                        <Input 
                          name='EDRPOU'
                          id='EDRPOU'
                          type='text'
                          value={bankAccount.settings.EDRPOU}
                          disabled={true}
                        />
                      </InputGroup>
                    </Col>
                    <Col xs={12}>
                      <Label className='form-label' for='credit-card'>
                        Отримувач
                      </Label>
                      <InputGroup>
                        <Input 
                          name='name'
                          id='name'
                          type='text'
                          value={bankAccount.settings.name}
                          disabled={true}
                        />
                      </InputGroup>
                    </Col>

                    <Col xs={12}>
                      <Label className='form-label' for='credit-card'>
                        Призначення платежу
                      </Label>
                      <InputGroup>
                        <Input 
                          name='name'
                          id='name'
                          type='textarea'
                          value={`Поповнення балансу студента #${store.user.id} (${store.user.email})`}
                          disabled={true}
                        />
                      </InputGroup>
                    </Col>
                  </Fragment>
                )}
              </Row>
            </Col>
          </Row>
        </CardBody>
      </Card>
    </Fragment>
  )
}

export default PayBalance
