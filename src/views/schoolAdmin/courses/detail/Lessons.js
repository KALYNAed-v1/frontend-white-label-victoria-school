// ** React Imports
import { Fragment, useEffect, useState } from 'react'

// ** Reactstrap Imports
import { Row, Col, Card, CardBody, CardTitle, CardHeader, CardText, Button, Input, Label, UncontrolledTooltip } from 'reactstrap'

import CardAction from '@components/card-actions'
import { Check, ChevronDown, Link, RotateCw, X, Eye, Edit, Clipboard } from 'react-feather'
import { useDispatch, useSelector } from 'react-redux'

import Swal from 'sweetalert2'
import { ReactSortable } from 'react-sortablejs'

import withReactContent from 'sweetalert2-react-content'

import AddCourseSectionModal from './AddCourseSectionModal'

import { createCourseSection, deleteCourseSection, createCourseLesson, deleteCourseLesson, changeSectionPosition, getCourse } from './store'
import AddCourseLessonModal from './AddCourseLessonModal'
import EditCourseSectionModal from './EditCourseSectionModal'
import EditCourseLessonModal from './EditCourseLessonModal'
import { useNavigate } from 'react-router-dom'
import Section from './Section'
import CopyLessonModal from './CopyLessonModal'
import MoveLessonModal from './MoveLessonModal'
import CopyCourseModal from './CopyCourseModal'
import CopyCourseSectionModal from './CopyCourseSectionModal'

const MySwal = withReactContent(Swal)

const LessonsTabs = () => {
  const store = useSelector(state => state.schoolAdminCoursesDetail)
  const { school } = useSelector(state => state.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [showCreateModal, setShowCreateModal] = useState(false)
  const [selectedSection, setSelectedSection] = useState(null)
  const [selectedLesson, setSelectedLesson] = useState(null)
  const [showCreateLessonModal, setShowCreateLessonModal] = useState(false)
  const [showEditSectionModal, setShowEditSectionModal] = useState(false)
  const [showEditLessonModal, setShowEditLessonModal] = useState(false)

  const [selectedCourseCopy, setSelectedCourseCopy] = useState(null)
  const [selectedCourseSectionCopy, setSelectedCourseSectionCopy] = useState(null)
  const [selectedLessonCopy, setSelectedLessonCopy] = useState(null)
  const [selectedLessonMove, setSelectedLessonMove] = useState(null)

  const [sections, setSections] = useState(store.selectedCourse ? store.selectedCourse.courseSections : [])

  useEffect(() => {
    if (JSON.stringify(store.selectedCourse.courseSections) !== JSON.stringify(sections)) {
      const newPositions = [];

      sections.forEach((item, i) => {
        newPositions.push({
          id: item.id,
          position: i
        })
      })
      dispatch(changeSectionPosition({
        courseId: store.selectedCourse.id,
        courseSectionId: null,
        data: {
          positions: newPositions
        }
      }))
    }
  }, [sections])

  useEffect(() => {
    if (store.selectedCourse) {
      setSections(store.selectedCourse.courseSections)
    }
  }, [store.selectedCourse])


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
      { 
        (school.key == 'tec' && store.selectedCourse.isKalynaAcademy) || !store.selectedCourse.isKalynaAcademy ? (
          <Row className='mb-1'>
            <Col md='12' sm='12'>
             
              <Button className='me-1' color='primary' onClick={() => setShowCreateModal(true)}>
                Додати розділ
              </Button>

              <Button className='me-1 mr-1' color='primary' onClick={() => setSelectedCourseCopy(store.selectedCourse)}>
                Скопіювати курс
              </Button>
            </Col>
          </Row>
        ) : null
      }
      
        <ReactSortable
            group={{
              name: 'sections',
              put: false,
              pull: false
            }}
            className='row sortable-row' 
            list={sections} 
            setList={(currentList, sortable, _store) => {
              if (_store.dragging && _store.dragging.props && JSON.stringify(_store.dragging.props.list) !== JSON.stringify(currentList)) {
                if ((school.key == 'tec' && store.selectedCourse.isKalynaAcademy) || !store.selectedCourse.isKalynaAcademy) {
                  setSections(currentList)
                }
              }
            }}
            animation={500}
            delayOnTouchStart={true}
            delay={2}
          >
          {sections
            .map((item) => {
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

                        {
                          (school.key == 'tec' && store.selectedCourse.isKalynaAcademy) || !store.selectedCourse.isKalynaAcademy ? (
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
                              <Button outline className='btn-icon me-1' id={`school-admin-courses-sections-edit-${item.id}`} onClick={() => {
                                setSelectedSection(item.id)
                                setShowEditSectionModal(true)
                              }}>
                                <Edit className='font-medium-3' />
                              </Button>
                              <UncontrolledTooltip placement='top' target={`school-admin-courses-sections-edit-${item.id}`}>
                                Редагувати
                              </UncontrolledTooltip>
                              <Button outline className='btn-icon me-1' id={`school-admin-courses-sections-copy-${item.id}`} onClick={() => {
                                setSelectedCourseSectionCopy(item)
                              }}>
                                <Clipboard className='font-medium-3' />
                              </Button>
                              <UncontrolledTooltip placement='top' target={`school-admin-courses-sections-copy-${item.id}`}>
                                Копіювати
                              </UncontrolledTooltip>
                              <Button outline color="danger" className='btn-icon me-1' id={`school-admin-courses-sections-delete-${item.id}`} onClick={() => {
                                handleDeleteClick(store.selectedCourse.id, item.id)
                              }}>
                                <X className='font-medium-3' />
                              </Button>
                              <UncontrolledTooltip placement='top' target={`school-admin-courses-sections-delete-${item.id}`}>
                                Видалити
                              </UncontrolledTooltip>
                            </Col>
                          ) : null
                        }
                      </Row>
                      <hr />

                      <Section
                        lessons={item.courseLessons}
                        setSelectedLesson={setSelectedLesson}
                        setShowEditLessonModal={setShowEditLessonModal}
                        selectedCourse={store.selectedCourse}
                        handleDeleteLessonClick={handleDeleteLessonClick}
                        setSelectedLessonCopy={setSelectedLessonCopy}
                        setSelectedLessonMove={setSelectedLessonMove}
                      />
                      
                    </CardBody>
                  </CardAction>
                </Col>
              </Row>
            )
          })}
        </ReactSortable>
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

    { selectedLessonCopy && (<CopyLessonModal
      show={selectedLessonCopy}
      closeModal={() => setSelectedLessonCopy(null)}
      lessonId={selectedLessonCopy}
      getCourse={() => {
        dispatch(getCourse(parseInt(store.selectedCourse.id)))
      }}
    />) }

    { selectedCourseCopy && (<CopyCourseModal
      show={selectedCourseCopy}
      closeModal={() => setSelectedCourseCopy(null)}
      selectedCourse={selectedCourseCopy}
    />) }

    { selectedCourseSectionCopy && (<CopyCourseSectionModal
      show={selectedCourseSectionCopy}
      closeModal={() => setSelectedCourseSectionCopy(null)}
      courseSection={selectedCourseSectionCopy}
      getCourse={() => {
        dispatch(getCourse(parseInt(store.selectedCourse.id)))
      }}
    />) }

    { selectedLessonMove && (<MoveLessonModal
      show={selectedLessonMove}
      closeModal={() => setSelectedLessonMove(null)}
      lessonId={selectedLessonMove}
      getCourse={() => {
        dispatch(getCourse(parseInt(store.selectedCourse.id)))
      }}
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
