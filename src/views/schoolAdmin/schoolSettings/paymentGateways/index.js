import { Fragment, useState } from "react"
import { useDispatch } from "react-redux"
import { Form } from "react-router-dom"
import { Button, Card, CardBody, CardHeader, CardTitle, Col, Input, Label, Row } from "reactstrap"
import { updatePaymentSettings } from "../store"

const SchoolPaymentGateway = ({ data }) => {
  const dispatch = useDispatch()
  const { paymentGateways } = data.settings ? data.settings.account : null
  const [bankAccount, setBankAccount] = useState(
    paymentGateways && paymentGateways.find(pg => pg.paymentGateway.gateway === 'bank-account') ? paymentGateways.find(pg => pg.paymentGateway.gateway === 'bank-account').settings : {
    EDRPOU: '',
    IBAN: '',
    name: ''
  })

  const [fondy, setFondy] = useState(
    paymentGateways && paymentGateways.find(pg => pg.paymentGateway.gateway === 'fondy') ? paymentGateways.find(pg => pg.paymentGateway.gateway === 'fondy').settings : {
    merchantId: '',
    secretKey: ''
  })

  const [wayforpay, setWayforpay] = useState(
    paymentGateways && paymentGateways.find(pg => pg.paymentGateway.gateway === 'wayforpay') ? paymentGateways.find(pg => pg.paymentGateway.gateway === 'wayforpay').settings : {
    merchantAccount: '',
    merchantSecretKey: '',
    merchantDomainName: ''
  })

  const onSubmit = (type) => {
    if (type === 'bank-account') {
      dispatch(updatePaymentSettings({
        gateway: 'bank-account',
        settings: bankAccount
      }))
    } else if (type === 'fondy') {
      dispatch(updatePaymentSettings({
        gateway: 'fondy',
        settings: fondy
      }))
    } else if (type === 'wayforpay') {
      dispatch(updatePaymentSettings({
        gateway: 'wayforpay',
        settings: wayforpay
      }))
    }
  }

  return (
    <Fragment>
      <Row>
        <Col lg='6' md='6' sm='12'>
          <Card>
            <CardHeader>
              <CardTitle tag='h4'>Розрахунковий рахунок</CardTitle>
            </CardHeader>

            <CardBody>
              
                <Row>
                  <Col sm='12' className='mb-1'>
                    <Label className='form-label' for='name'>
                      Назва компанії
                    </Label>
                    <Input
                      type='text' 
                      name='name' 
                      id='name' 
                      placeholder='' 
                      defaultValue={bankAccount.name}
                      value={bankAccount.name} 
                      onChange={(e) => {
                        setBankAccount({
                          ...bankAccount,
                          name: e.target.value
                        })
                      }}
                    />
                  </Col>
                  <Col sm='12' className='mb-1'>
                    <Label className='form-label' for='EDRPOU'>
                      Код ЄДРПОУ/РНОКПП
                    </Label>
                    <Input
                      type='text'
                      name='EDRPOU'
                      id='EDRPOU'
                      placeholder=''
                      defaultValue={bankAccount.EDRPOU}
                      value={bankAccount.EDRPOU}
                      onChange={(e) => {
                        setBankAccount({
                          ...bankAccount,
                          EDRPOU: e.target.value
                        })
                      }}
                      />
                  </Col>
                  <Col sm='12' className='mb-1'>
                    <Label className='form-label' for='IBAN'>
                      Розрахунковий рахунок
                    </Label>
                    <Input
                      type='text'
                      name='IBAN'
                      id='IBAN'
                      placeholder=''
                      defaultValue={bankAccount.IBAN}
                      value={bankAccount.IBAN} 
                      onChange={(e) => {
                        setBankAccount({
                          ...bankAccount,
                          IBAN: e.target.value
                        })
                      }}
                    />
                  </Col>
                  <Col sm='12'>
                    <div className='d-flex'>
                      <Button className='me-1' color='primary' type='submit' onClick={() => {
                        onSubmit('bank-account')
                      }}>
                        Зберегти
                      </Button>
                    </div>
                  </Col>
                </Row>
              
            </CardBody>
          </Card>
        </Col>
        <Col lg='6' md='6' sm='12'>
          <Card>
            <CardHeader>
              <CardTitle tag='h4'>Платіжні система WayForPay</CardTitle>
            </CardHeader>

            <CardBody>
              
                <Row>
                  <Col sm='12' className='mb-1'>
                    <Label className='form-label' for='merchantAccount'>
                      merchantAccount
                    </Label>
                    <Input
                      type='text'
                      name='merchantAccount'
                      id='merchantAccount'
                      placeholder=''
                      defaultValue={wayforpay.merchantAccount}
                      value={wayforpay.merchantAccount} 
                      onChange={(e) => {
                        setWayforpay({
                          ...wayforpay,
                          merchantAccount: e.target.value
                        })
                      }}
                      disabled={false}
                    />
                  </Col>
                  <Col sm='12' className='mb-1'>
                    <Label className='form-label' for='merchantSecretKey'>
                      merchantSecretKey
                    </Label>
                    <Input
                      type='text'
                      name='merchantSecretKey'
                      id='merchantSecretKey'
                      placeholder=''
                      defaultValue={fondy.merchantSecretKey}
                      value={fondy.merchantSecretKey} 
                      onChange={(e) => {
                        setWayforpay({
                          ...wayforpay,
                          merchantSecretKey: e.target.value
                        })
                      }}
                      disabled={false}
                    />
                  </Col>
                  <Col sm='12' className='mb-1'>
                    <Label className='form-label' for='merchantDomainName'>
                      merchantDomainName
                    </Label>
                    <Input
                      type='text'
                      name='merchantDomainName'
                      id='merchantDomainName'
                      placeholder='' 
                      defaultValue={wayforpay.merchantDomainName}
                      value={wayforpay.merchantDomainName} 
                      onChange={(e) => {
                        setWayforpay({
                          ...wayforpay,
                          merchantDomainName: e.target.value
                        })
                      }}
                      disabled={false}
                    />
                  </Col>
                  <Col sm='12'>
                    <div className='d-flex'>
                      <Button className='me-1' color='primary' type='submit' disabled onClick={() => {
                        onSubmit('wayforpay')
                      }}>
                        Зберегти
                      </Button>
                      
                    </div>
                  </Col>
                </Row>
              
            </CardBody>
          </Card>
        </Col>
        {/* <Col lg='6' md='6' sm='12'>
          <Card>
            <CardHeader>
              <CardTitle tag='h4'>Платіжні система Fondy</CardTitle>
            </CardHeader>

            <CardBody>
              
                <Row>
                  <Col sm='12' className='mb-1'>
                    <Label className='form-label' for='merchantId'>
                      ID магазину
                    </Label>
                    <Input
                      type='text'
                      name='merchantId'
                      id='merchantId'
                      placeholder=''
                      defaultValue={fondy.merchantId}
                      value={fondy.merchantId} 
                      onChange={(e) => {
                        setFondy({
                          ...fondy,
                          merchantId: e.target.value
                        })
                      }}
                      disabled={true}
                    />
                  </Col>
                  <Col sm='12' className='mb-1'>
                    <Label className='form-label' for='secretKey'>
                      Секретний ключ
                    </Label>
                    <Input
                      type='text'
                      name='secretKey'
                      id='secretKey'
                      placeholder='' 
                      defaultValue={fondy.secretKey}
                      value={fondy.secretKey} 
                      onChange={(e) => {
                        setFondy({
                          ...fondy,
                          secretKey: e.target.value
                        })
                      }}
                      disabled={true}
                    />
                  </Col>
                  <Col sm='12'>
                    <div className='d-flex'>
                      <Button className='me-1' color='primary' type='submit' disabled onClick={() => {
                        onSubmit('fondy')
                      }}>
                        Зберегти
                      </Button>
                      
                    </div>
                  </Col>
                </Row>
              
            </CardBody>
          </Card>
        </Col> */}
      </Row>
    </Fragment>
  )
}

export default SchoolPaymentGateway