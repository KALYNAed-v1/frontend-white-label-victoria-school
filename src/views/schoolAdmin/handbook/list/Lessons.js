// ** React Imports
import { Fragment } from 'react'

// ** Reactstrap Imports
import { Row, Col, CardBody } from 'reactstrap'

import CardAction from '@components/card-actions'
import {useSelector } from 'react-redux'
import Section from './Section'

const LessonsTabs = () => {
  const store = useSelector(state => state.schoolAdminHandbookList)
  console.log(store.data)

  return (
    <Fragment>
      {store.data.courseSections.map((item) => {
        return (
          <Row className='draggable' key={`${item.id}${Date.now()}`}>
            <Col md='12' sm='12'>
              <CardAction title={item.name} actions='collapse' className={`draggable-cards`}>
                <CardBody className='pt-0'>
                  <Row className='mb-1'>
                    <Col md='1' sm='1'>
                      <div className='me-25'>
                        <img className='rounded me-50' src={item.cover.originalUrl} alt='Generic placeholder image' height='100' width='100' />
                      </div>
                    </Col>
                  </Row>
                  <hr />

                  <Section
                    lessons={item.courseLessons}
                    selectedCourse={store.data}
                  />
                  
                </CardBody>
              </CardAction>
            </Col>
          </Row>
        )
      })}
    </Fragment>
  )
}

export default LessonsTabs
