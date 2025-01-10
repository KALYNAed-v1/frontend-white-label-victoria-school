import { Button, CardBody, Col, Row } from "reactstrap"

import CardAction from '@components/card-actions'
import { useDispatch, useSelector } from "react-redux"
import { Fragment } from "react"
import Section from "./Section"
import { setSelectedCourse } from "../store"
import { ArrowLeft } from "react-feather"


const Lessons = ({ selectedCourse, marathonId }) => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.schoolAdminMarathonsViewCourses)

  console.log(selectedCourse)

  return (
    <Fragment>
      <Row className='mb-1'>
        <Col xs={12}>
          <Button.Ripple className='btn-icon' outline color='primary' onClick={() => {
            dispatch(setSelectedCourse(null))
          }}>
            <ArrowLeft size={16} />
          </Button.Ripple>
        </Col>
      </Row>

      { selectedCourse.courseSections.slice().sort((a, b) => parseInt(a.position) - parseInt(b.position)).filter(item => item.isOpened).map((item, index, arr) => {
        return (
            <Row key={`${item.id}${Date.now()}`}>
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
                      selectedCourse={selectedCourse}
                      marathonId={marathonId}
                      sectionId={item.id}
                      isLearned={item.isLearned}
                      isPreviousLearned={arr[index-1] ? arr[index-1].isLearned : true }
                    />
                    
                  </CardBody>
                </CardAction>
              </Col>
            </Row>
          )
        })
      }
    </Fragment>
  )
}

export default Lessons