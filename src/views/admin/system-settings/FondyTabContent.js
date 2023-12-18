// ** React Imports
import { Fragment, useEffect, useState } from 'react'

// ** Reactstrap Imports
import { Row, Col, Card, Input, Label, Button, CardBody, CardTitle, CardHeader, Spinner } from 'reactstrap'

import { useDispatch } from 'react-redux'
import { updateSystemSettings } from './store'

const FondyTabContent = ({ store }) => {
  const dispatch = useDispatch()

  const [testMode, setTestMode] = useState(false)
  const [merchantId, setMerchantId] = useState('')
  const [secretKey, setSecretKey] = useState('')

  useEffect(() => {
    if (store.settings) {
      const fondy = store.settings.find(s => s.key === 'fondy')

      if (fondy) {
        setTestMode(fondy.data.testMode)
        setMerchantId(fondy.data.merchantId)
        setSecretKey(fondy.data.secretKey)
      }
    }
  }, [store.settings])

  const save = () => {
    dispatch(updateSystemSettings([
      {
        key: 'fondy',
        data: {
          testMode,
          merchantId,
          secretKey,
        }
      }
    ]))
  }

  return (
    <Fragment>
      <Card>
        <CardHeader className='border-bottom'>
          <CardTitle tag='h4'>Налаштування Fondy</CardTitle>
        </CardHeader>
        <CardBody className='py-2 my-25'>
          <Row>
            <Col sm='6' className='mb-1'>
              <div className='form-check form-check-inline'>
                <Input
                  type='checkbox'
                  id='fondy-test-mone'
                  checked={testMode}
                  onChange={(e) => setTestMode(e.target.checked)}
                />
                <Label for='fondy-test-mone' className='form-check-label'>
                  Тестовий режим
                </Label>
              </div>
              
            </Col>
          </Row>
          <Row>
            <Col sm='6' className='mb-1'>
              <Label className='form-label' for='merchantId'>
                Merchant ID
              </Label>
              <Input
                id='merchantId' 
                placeholder=''
                value={merchantId}
                onChange={(e) => setMerchantId(e.target.value)}
              />
              
            </Col>
            <Col sm='6' className='mb-1'>
              <Label className='form-label' for='secretKey'>
                Secret Key
              </Label>
              <Input
                id='secretKey' 
                placeholder=''
                value={secretKey}
                onChange={(e) => setSecretKey(e.target.value)}
              />
              
            </Col>
          </Row>

          <Row>
            <Col className='mt-2' sm='12'>
              {
                store.isUpdating ? (
                  <Button.Ripple outline color='primary' disabled>
                    <Spinner color='red' size='sm' />
                  </Button.Ripple>
                ) : (
                  <Button onClick={save} className='me-1' color='primary' >
                    Зберегти зміни
                  </Button>
                )
              }
            </Col>
          </Row>
        </CardBody>
      </Card>
    </Fragment>
  )
}

export default FondyTabContent
