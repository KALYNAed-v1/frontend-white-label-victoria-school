// ** React Imports
import { Fragment, useState } from 'react'

// ** Reactstrap Imports
import { Row, Col, Card, CardBody, CardTitle, CardHeader, CardText, Button, Input, Label } from 'reactstrap'

import CardAction from '@components/card-actions'
import { Check, ChevronDown, Link, RotateCw, X, Eye, Edit } from 'react-feather'
import { useDispatch, useSelector } from 'react-redux'

import Swal from 'sweetalert2'

import withReactContent from 'sweetalert2-react-content'

import AddCourseSectionModal from './AddCourseSectionModal'

import { createCourseSection, deleteCourseSection, createCourseLesson, deleteCourseLesson } from './store'
import AddCourseLessonModal from './AddCourseLessonModal'
import EditCourseSectionModal from './EditCourseSectionModal'
import EditCourseLessonModal from './EditCourseLessonModal'
import { useNavigate } from 'react-router-dom'

const MySwal = withReactContent(Swal)

const LessonsTabs = () => {
  const store = useSelector(state => state.schoolAdminCoursesDetail)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [showCreateModal, setShowCreateModal] = useState(false)
  const [selectedSection, setSelectedSection] = useState(null)
  const [selectedLesson, setSelectedLesson] = useState(null)
  const [showCreateLessonModal, setShowCreateLessonModal] = useState(false)
  const [showEditSectionModal, setShowEditSectionModal] = useState(false)
  const [showEditLessonModal, setShowEditLessonModal] = useState(false)


  const handleDeleteClick = (courseId, courseSectionId) => {
    return MySwal.fire({
      title: 'Ви впевнені, що хочете видалити?',
      text: "Дану операцію не можна буде відмінити!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Так, видалити!',
      cancelButtonText: 'Відміна',
      customClass: {
        confirmButton: 'btn btn-primary',
        cancelButton: 'btn btn-outline-danger ms-1'
      },
      buttonsStyling: false
    }).then(function (result) {
      if (result.value) {
        dispatch(deleteCourseSection({courseId, courseSectionId}))
      }
    })
  }

  const handleDeleteLessonClick = (courseId, courseLessonId) => {
    return MySwal.fire({
      title: 'Ви впевнені, що хочете видалити?',
      text: "Дану операцію не можна буде відмінити!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Так, видалити!',
      cancelButtonText: 'Відміна',
      customClass: {
        confirmButton: 'btn btn-primary',
        cancelButton: 'btn btn-outline-danger ms-1'
      },
      buttonsStyling: false
    }).then(function (result) {
      if (result.value) {
        dispatch(deleteCourseLesson({courseId, courseLessonId}))
      }
    })
  }

  return (
    <Fragment>
      <Row className='mb-1'>
        <Col md='12' sm='12'>
          <Button className='me-1' color='primary' onClick={() => setShowCreateModal(true)}>
            Додати розділ
          </Button>
        </Col>
      </Row>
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
                  
                  <Col
                    style={{
                      marginTop: 25,
                      marginLeft: 50,
                    }}
                  >
                    <Button className='me-1' color='primary' onClick={() => {
                      setSelectedSection(item.id)
                      setShowCreateLessonModal(true)
                    }}>
                      Додати урок
                    </Button>
                    <Button outline className='btn-icon me-1' onClick={() => {
                      setSelectedSection(item.id)
                      setShowEditSectionModal(true)
                    }}>
                      <Edit className='font-medium-3' />
                    </Button>
                    <Button outline color="danger" className='btn-icon me-1' onClick={() => {
                      handleDeleteClick(store.selectedCourse.id, item.id)
                    }}>
                      <X className='font-medium-3' />
                    </Button>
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
                          <Button outline className='btn-icon me-1' onClick={() => {
                            setSelectedLesson(lesson.id)
                            setShowEditLessonModal(true)
                          }}>
                            <Edit className='font-medium-3' />
                          </Button>
                          <Button outline color="danger" className='btn-icon' onClick={() => {
                            handleDeleteLessonClick(store.selectedCourse.id, lesson.id)
                          }}>
                            <X className='font-medium-3' />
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
    <AddCourseSectionModal
      show={showCreateModal}
      closeCreateModal={() => setShowCreateModal(false)}
      createCourseSection={createCourseSection}
      course={store.selectedCourse}
    />
    { showEditSectionModal && (<EditCourseSectionModal
      show={showEditSectionModal}
      closeCreateModal={() => setShowEditSectionModal(false)}
      createCourseSection={createCourseSection}
      course={store.selectedCourse}
      section={store.selectedCourse.courseSections.find((courseSection) => courseSection.id === selectedSection)}
    />) }
    { showEditLessonModal && (<EditCourseLessonModal
      show={showEditLessonModal}
      closeCreateModal={() => setShowEditLessonModal(false)}
      createCourseSection={createCourseSection}
      course={store.selectedCourse}
      selectedLesson={selectedLesson}
    />) }
    <AddCourseLessonModal
      show={showCreateLessonModal}
      section={selectedSection}
      closeCreateModal={() => setShowCreateLessonModal(false)}
      createCourseLesson={createCourseLesson}
      course={store.selectedCourse}
    />
    </Fragment>
  )
}

export default LessonsTabs
