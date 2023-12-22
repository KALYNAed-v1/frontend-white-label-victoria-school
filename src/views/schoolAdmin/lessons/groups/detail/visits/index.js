import moment from 'moment'

import { useDispatch, useSelector } from "react-redux"
import { Fragment, useEffect, useState } from "react"
import { Col, Card, CardHeader, CardBody, Row, Label, Button, Input } from 'reactstrap'

import Flatpickr from 'react-flatpickr'
import toast from 'react-hot-toast'

import '@styles/react/libs/flatpickr/flatpickr.scss'

const Visits = ({ groupId }) => {
  const dispatch = useDispatch()
  const [loading, setLoading] = useState(false)
  const [startDate, setStartDate] = useState(moment().startOf('month').toISOString())
  const [endDate, setEndDate] = useState(moment().toISOString())

  const onSubmit = () => {
    setLoading(true)
  }

  return (
    <Fragment>
      <Card>
        <CardHeader tag={'h4'}>
          Звіт про відвідуваність уроків
        </CardHeader>
        <CardBody>
        <Row>
          <Col md='6' sm='12' className='mb-1'>
            <Label className='form-label' for='nameMulti'>
              Початкова дата
            </Label>
            <Flatpickr
              required
              id='startDate'
              name='startDate'
              className='form-control'
              onChange={date => setStartDate(date[0])}
              value={startDate}
              options={{
                enableTime: false,
                dateFormat: 'Y-m-d',
              }}
            />
          </Col>
          <Col md='6' sm='12' className='mb-1'>
            <Label className='form-label' for='lastNameMulti'>
              Кінцева дата
            </Label>
            <Flatpickr
              required
              id='endDate'
              name='endDate'
              className='form-control'
              onChange={date => setEndDate(date[0])}
              value={endDate}
              options={{
                enableTime: false,
                dateFormat: 'Y-m-d',
              }}
            />
          </Col>
          
          <Col sm='12'>
            <div className='d-flex'>
              <Button disabled={loading} className='me-1' color='primary' onClick={onSubmit}>
                Сформувати звіт
              </Button>
            </div>
          </Col>
        </Row>
        </CardBody>
      </Card>
    </Fragment>
    
  )
}

export default Visits
