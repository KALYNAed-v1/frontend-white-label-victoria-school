import Spinner from '@src/@core/components/spinner/Loading-spinner'
import { Card, Col, Row, Label, Input, CardBody, Button } from 'reactstrap'
import Flatpickr from 'react-flatpickr'
import Select from 'react-select'

import '@styles/react/libs/flatpickr/flatpickr.scss'
import { useDispatch, useSelector } from 'react-redux'
import { changeParams, getSchools } from './store'
import { Fragment, useEffect, useState } from 'react'
import { selectThemeColors } from '@utils'
import moment from 'moment'
import AnalyticsNewRegistrations from './newRegistrations'
import AnalyticsStudents from './students'
import AnalyticsNewCoursesAndLessons from './newCoursesAndLessons'
import AdminAnalyticsTopSchoolsByProfit from './topSchoolsByProfit'
import AnalyticsMarathons from './marathons'

const Analytics = () => {
  const dispatch = useDispatch()
  const store = useSelector(store => store.adminAnalytics)

  const [startDate, setStartDate] = useState(store.params.startDate)
  const [endDate, setEndDate] = useState(store.params.endDate)
  const [schoolId, setSchoolId] = useState(store.params.schoolId)
  
  useEffect(() => {
    dispatch(getSchools())
  }, [])

  if (store.isSchoolsLoading) {
    return (<Spinner />)
  }

  return (
    <Fragment>
      <AnalyticsStudents
        startDate={store.params.startDate}
        endDate={store.params.endDate}
        schoolId={store.params.schoolId}
      />
      <div className='mb-5'>
        
      </div>
      <Card>
        <CardBody>
          <Col xs={12}>
            <Row>
              <Col xs={4}>
                <Label className='form-label' for='price'>
                  Школа
                </Label>
                <Select
                  theme={selectThemeColors}
                  className='react-select'
                  classNamePrefix='select'
                  options={store.data.schools.map(school => ({...school, label: school.name, value: school.id}))}
                  isClearable={false}
                  onChange={(v) => { setSchoolId(v.id) }}
                />
              </Col>
              <Col xs={3}>
                <Label className='form-label' for='username'>
                  Початкова дата
                </Label>
                <Flatpickr
                  required
                  id='startDate'
                  name='startDate'
                  className='form-control'
                  defaultValue={startDate}
                  onChange={date => setStartDate(date[0])}
                  options={{
                    enableTime: false,
                    dateFormat: 'Y-m-d',
                  }}
                />
              </Col>
              <Col xs={3}>
                <Label className='form-label' for='username'>
                  Кінцева дата
                </Label>
                <Flatpickr
                  required
                  id='endDate'
                  name='endDate'
                  className='form-control'
                  defaultValue={endDate}
                  onChange={date => setEndDate(date[0])}
                  options={{
                    enableTime: false,
                    dateFormat: 'Y-m-d',
                  }}
                />
              </Col>
              <Col xs={2}>
                <Button
                  style={{ marginTop: '1.6rem'}}
                  color='primary'
                  onClick={() => {
                    dispatch(changeParams({
                      schoolId,
                      startDate: moment(startDate).startOf('day').format('YYYY-MM-DD HH:mm:ss'),
                      endDate: moment(endDate).endOf('day').format('YYYY-MM-DD HH:mm:ss')
                    }))
                  }}
                >Показати</Button>
              </Col>
            </Row>
          </Col>
        </CardBody>
      </Card>
      
      <AnalyticsNewRegistrations
        startDate={store.params.startDate}
        endDate={store.params.endDate}
        schoolId={store.params.schoolId}
      />

      <AnalyticsNewCoursesAndLessons
        startDate={store.params.startDate}
        endDate={store.params.endDate}
        schoolId={store.params.schoolId}
      />

      <AnalyticsMarathons
        startDate={store.params.startDate}
        endDate={store.params.endDate}
        schoolId={store.params.schoolId}
      />

      <AdminAnalyticsTopSchoolsByProfit 
        startDate={store.params.startDate}
        endDate={store.params.endDate}
        schoolId={store.params.schoolId}
      />
    </Fragment>
  )
}

export default Analytics
