// ** React Imports
import { Fragment } from 'react'

// ** Reactstrap Imports
import { Row, Col, CardBody, Button } from 'reactstrap'

import CardAction from '@components/card-actions'
import { Eye } from 'react-feather'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

const LessonsTabs = () => {
  const store = useSelector(state => state.teacherCoursesDetail)
  const navigate = useNavigate()

  return (
    <Fragment>
      {store
        .selectedCourse
        .courseSections
        .slice()
        .sort((a, b) => {
          return parseInt(a.id) - parseInt(b.id);
        })
        .map((item) => {
       return (<Row>
          <Col md='12' sm='12'>
            <CardAction title={item.name} actions='collapse'>
              <CardBody className='pt-0'>
                <Row className='mb-1'>
                  <Col md='1' sm='1'>
                    <div className='me-25'>
                      <img className='rounded me-50' src={item.cover.originalUrl} alt='Generic placeholder image' height='100' width='100' />
                    </div>
                  </Col>
                </Row>
                <hr />
                {item.courseLessons.slice().sort((a, b) => { return parseInt(a.id) - parseInt(b.id); }).map((lesson, index2) => {
                  return (
                    <div key={index2} className='d-flex mt-2'>
                      <div className='flex-shrink-0'>
                        <img className='me-1' src={lesson.cover.originalUrl} alt={lesson.name} height='38' width='38' />
                      </div>
                      <div className='d-flex align-item-center justify-content-between flex-grow-1'>
                        <div className='me-1'>
                          <p className='fw-bolder mb-0'>{lesson.name}</p>
                          <span>{lesson.description || ''}</span>
                        </div>
                        <div className='mt-50 mt-sm-0'>
                          <Button outline className='btn-icon me-1' onClick={() => {
                            navigate(`/courses/${store.selectedCourse.id}/lessons/${lesson.id}`)
                          }}>
                            <Eye className='font-medium-3' />
                          </Button>
                          
                        </div>
                      </div>
                    </div>
                  )
                })}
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
