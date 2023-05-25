// ** React Imports
import { Fragment, useState } from 'react'

// ** Reactstrap Imports
import {
  Row,
  Col,
  Card,
  Form,
  Label,
  Input,
  Button,
  CardBody,
  CardTitle,
  CardHeader,
  InputGroup
} from 'reactstrap'

// ** Third Party Components
import { useForm, Controller } from 'react-hook-form'

const PayBalance = () => {
  // ** States
  const [paymentMethod, setPaymentMethod] = useState('card')

  // ** Hooks
  const {
    control,
    setError,
    handleSubmit,
    formState: {}
  } = useForm({
    defaultValues: {
      amount: 1000.00,
      iban: 'UA 44 899998 0314040698000022775',
      receiver: 'ГУ Казначейства  у  Хмельницькій області',
      paymentComment: 'Поповнення балансу користувача Bohdan Hluzdan (#3)'
    }
  })

  const onSubmit = data => {
    if (data.cardInput.length <= 0) {
      setError('cardInput', {
        type: 'manual',
        message: 'Please Enter Valid Card Number'
      })
    }
  }

  return (
    <Fragment>
      <Card>
        <CardHeader className='border-bottom'>
          <CardTitle tag='h4'>Керування балансом</CardTitle>
        </CardHeader>
        <CardBody className='my-1 py-25'>
          <Row className='gx-4'>
            <Col lg='6'>
              <Row tag={Form} className='gx-2 gy-1' onSubmit={handleSubmit(onSubmit)}>
                <Col xs={12}>
                  <div className='form-check mb-1'>
                    <Input
                      type='radio'
                      value='card'
                      id='card-radio'
                      name='payment-method-radio'
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                    />
                    <Label className='form-check-label' for='card-radio'>
                      Онлайн платіж
                    </Label>
                  </div>
                  <div className='form-check mb-1'>
                    <Input
                      type='radio'
                      value='paypal'
                      id='paypal-radio'
                      name='payment-method-radio'
                      checked={paymentMethod === 'paypal'}
                      onChange={() => setPaymentMethod('paypal')}
                    />
                    <Label className='form-check-label' for='paypal-radio'>
                      Платіж за реквізитами
                    </Label>
                  </div>
                </Col>
                {paymentMethod === 'card' && (
                  <Fragment>
                    <Col xs={12}>
                      <Label className='form-label' for='credit-card'>
                        Введіть суму (грн.)
                      </Label>
                      <InputGroup>
                        <Controller
                          id='credit-card'
                          name='amount'
                          control={control}
                          placeholder='1000.00'
                          render={({ field }) => (
                            <Input
                              {...field}
                              type='number'
                              defaultValue={'1000.00'}
                            />
                          )}
                        />
                      </InputGroup>
                    </Col>
                    
                    <Col className='mt-2 pt-1' xs={12}>
                      <Button type='submit' className='me-1' color='primary'>
                        Перейти до оплати
                      </Button>
                    </Col>
                  </Fragment>
                )}
                {paymentMethod === 'paypal' && (
                  <Fragment>
                    <Col xs={12}>
                      <Label className='form-label' for='credit-card'>
                        Розрахунковий рахунок
                      </Label>
                      <InputGroup>
                        <Controller
                          id='credit-card'
                          name='iban'
                          control={control}
                          placeholder='1000.00'
                          render={({ field }) => (
                            <Input
                              {...field}
                              type='text'
                              disabled
                            />
                          )}
                        />
                      </InputGroup>
                    </Col>
                    <Col xs={12}>
                      <Label className='form-label' for='credit-card'>
                        Отримувач
                      </Label>
                      <InputGroup>
                        <Controller
                          id='credit-card'
                          name='receiver'
                          control={control}
                          placeholder=''
                          render={({ field }) => (
                            <Input
                              {...field}
                              type='text'
                              disabled
                            />
                          )}
                        />
                      </InputGroup>
                    </Col>

                    <Col xs={12}>
                      <Label className='form-label' for='credit-card'>
                        Призначення платежу
                      </Label>
                      <InputGroup>
                        <Controller
                          id='credit-card'
                          name='paymentComment'
                          control={control}
                          placeholder=''
                          render={({ field }) => (
                            <Input
                              {...field}
                              type='text'
                              disabled
                            />
                          )}
                        />
                      </InputGroup>
                    </Col>
                    
                    {paymentMethod === 'card' && (
                      <Col className='mt-2 pt-1' xs={12}>
                        <Button type='submit' className='me-1' color='primary'>
                          Перейти до оплати
                        </Button>
                      </Col>
                    )}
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
