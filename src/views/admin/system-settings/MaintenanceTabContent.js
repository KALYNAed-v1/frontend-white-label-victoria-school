// ** React Imports
import { Fragment, useEffect, useState } from 'react'

// ** Reactstrap Imports
import { Row, Col, Card, Input, Label, Button, CardBody, CardTitle, CardHeader, Spinner } from 'reactstrap'

import { useDispatch } from 'react-redux'
import Flatpickr from 'react-flatpickr'
import '@styles/react/libs/flatpickr/flatpickr.scss'
import { updateSystemSettings } from './store'

const MaintenanceTabContent = ({ store }) => {
  const dispatch = useDispatch()

  const [enabled, setEnabled] = useState(false)
  const [startAt, setStartAt] = useState(null)
  const [endAt, setEndAt] = useState(null)

  useEffect(() => {
    if (store.settings) {
      const maintenance = store.settings.find(s => s.key === 'maintenance')

      if (maintenance) {
        setEnabled(maintenance.data.status === 'none' ? false : true)
        setStartAt(maintenance.data.startAt)
        setEndAt(maintenance.data.endAt)
      }
    }
  }, [store.settings])

  const save = () => {
    dispatch(updateSystemSettings([
      {
        key: 'maintenance',
        data: {
          status: enabled ? 'planned' : 'none',
          startAt: enabled ? startAt : null,
          endAt: enabled ? endAt : null,
        }
      }
    ]))
  }

  return (
    <Fragment>
      <Card>
        <CardHeader className='border-bottom'>
          <CardTitle tag='h4'>Технічні роботи</CardTitle>
        </CardHeader>
        <CardBody className='py-2 my-25'>
          <Row>
            <Col sm='6' className='mb-1'>
              <div className='form-check form-check-inline'>
                <Input
                  type='checkbox'
                  id='settings-maintenance'
                  checked={enabled}
                  onChange={(e) => setEnabled(e.target.checked)}
                />
                <Label for='settings-maintenance' className='form-check-label'>
                  Увімкнути
                </Label>
              </div>
              
            </Col>
          </Row>

          {
            enabled && (
              <Row>
                <Col sm='6' className='mb-1'>
                  <Label className='form-label' for='startAt'>
                    Час початку
                  </Label>
                  <Flatpickr
                    required
                    id='startAt'
                    name='startAt'
                    className='form-control'
                    onChange={date => setStartAt(date[0])}
                    value={startAt}
                    options={{
                      enableTime: true,
                      dateFormat: 'Y-m-d H:i',
                      time_24hr: true
                    }}
                  />
                </Col>

                <Col sm='6' className='mb-1'>
                  <Label className='form-label' for='name'>
                    Час закінчення
                  </Label>
                  <Flatpickr
                    required
                    id='endDate'
                    name='endDate'
                    className='form-control'
                    onChange={date => setEndAt(date[0])}
                    value={endAt}
                    options={{
                      enableTime: true,
                      dateFormat: 'Y-m-d H:i',
                      time_24hr: true
                    }}
                  />
                </Col>
              </Row>
            )
          }
            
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

export default MaintenanceTabContent
