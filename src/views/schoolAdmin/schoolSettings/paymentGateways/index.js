import { Fragment, useState } from "react"
import { Form } from "react-router-dom"
import { Button, Card, CardBody, CardHeader, CardTitle, Col, Input, Label, Row } from "reactstrap"

const SchoolPaymentGateway = ({ data }) => {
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
                    <Label className='form-label' for='nameVertical'>
                      Назва компанії
                    </Label>
                    <Input type='text' name='name' id='nameVertical' placeholder='' />
                  </Col>
                  <Col sm='12' className='mb-1'>
                    <Label className='form-label' for='EmailVertical'>
                      Код ЄДРПОУ/РНОКПП
                    </Label>
                    <Input type='email' name='Email' id='EmailVertical' placeholder='' />
                  </Col>
                  <Col sm='12' className='mb-1'>
                    <Label className='form-label' for='mobileVertical'>
                      Розрахунковий рахунок
                    </Label>
                    <Input type='number' name='mobile' id='mobileVertical' placeholder='' />
                  </Col>
                  <Col sm='12'>
                    <div className='d-flex'>
                      <Button className='me-1' color='primary' type='submit' onClick={e => e.preventDefault()}>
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
              <CardTitle tag='h4'>Платіжні система Fondy</CardTitle>
            </CardHeader>

            <CardBody>
              
                <Row>
                  <Col sm='12' className='mb-1'>
                    <Label className='form-label' for='nameVertical'>
                      ID магазину
                    </Label>
                    <Input type='text' name='name' id='nameVertical' placeholder='' />
                  </Col>
                  <Col sm='12' className='mb-1'>
                    <Label className='form-label' for='EmailVertical'>
                      Секретний ключ
                    </Label>
                    <Input type='email' name='Email' id='EmailVertical' placeholder='' />
                  </Col>
                  <Col sm='12'>
                    <div className='d-flex'>
                      <Button className='me-1' color='primary' type='submit' onClick={e => e.preventDefault()}>
                        Зберегти
                      </Button>
                      
                    </div>
                  </Col>
                </Row>
              
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Fragment>
  )
}

export default SchoolPaymentGateway