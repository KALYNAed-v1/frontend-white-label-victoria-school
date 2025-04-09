import React, { Fragment, useEffect, useState } from 'react'
import { useDispatch, useSelector } from "react-redux"

import { closeModal, getClassCourseLesson, setSelectedCourse, setSelectedLessonSection, getBack, classCourseShare } from './store'
import CardAction from '@components/card-actions'
import { attachCourseLesson } from "../store"

import Spinner from '@src/@core/components/spinner/Loading-spinner'

import parse from 'html-react-parser'

// ** Store & Actions
import { Eye } from 'react-feather'

// ** Reactstrap Imports
import {
  Row,
  Col,
  Button,
  Card,
  CardBody,
  ListGroup,
  ListGroupItem,
  Badge,
  UncontrolledTooltip,
  CardTitle,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  Nav,
  NavItem,
  NavLink,
  TabContent,
  TabPane
} from 'reactstrap'

import '@styles/react/libs/flatpickr/flatpickr.scss'
import '@styles/base/pages/app-invoice.scss'
import '@styles/react/libs/react-select/_react-select.scss'

import { getExercise } from "../../../../_shared/exercises";


const CoursesModal = ({ classId }) => {
  const store = useSelector(store => store.schoolAdminClassCourses)
  const { user } = useSelector(state => state.auth)
  const dispatch = useDispatch()
  const [activeTab, setActiveTab] = useState('ownCourses')

  useEffect(() => {
    if (store.isModalOpened) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => (document.body.style.overflow = "");
  }, [store.isModalOpened]);

  const toggleTab = tab => {
    if (activeTab !== tab) {
      dispatch(setSelectedLessonSection(null))
      dispatch(setSelectedCourse(null))
      setActiveTab(tab)
    }
  }

  const renderCourses = () => {
    return (
      <div className='app-user-list'>
        <Row>
        {
          store.data.map((item) => {
            return (
              <Col md='2' className='' key={item.id}>
                <Card onClick={() => dispatch(setSelectedCourse(item.id))}>
                  <img
                    className='img-fluid card-img-top' 
                    //onClick={() => navigate(`/courses/${item.id}`)} 
                    src={item.cover.originalUrl} alt='Card cap'
                    style={{ objectFit: 'cover'  }}
                  />
                  <CardBody>
                    <CardTitle tag='h6'>{item.name}</CardTitle>
                    
                  </CardBody>
                </Card>
              </Col>
            )
          })
        }
        </Row>
        
      </div>
    )
  }

  const renderCoursesKalynaAcademy = () => {
    return (
      <div className='app-user-list'>
        <Row>
        {
          store.kalynaAcademy.map((item) => {
            return (
              <Col md='2' className='' key={item.id}>
                <Card onClick={() => dispatch(setSelectedCourse(item.id))}>
                  <img
                    className='img-fluid card-img-top' 
                    //onClick={() => navigate(`/courses/${item.id}`)} 
                    src={item.cover.originalUrl} alt='Card cap'
                    style={{ objectFit: 'cover'  }}
                  />
                  <CardBody>
                    <CardTitle tag='h6'>{item.name}</CardTitle>
                    
                  </CardBody>
                </Card>
              </Col>
            )
          })
        }
        </Row>
        
      </div>
    )
  }

  const renderLessons = () => {
    const selectedCourse = store.data.find(item => item.id === store.selectedCourse)

    if (!selectedCourse) {
      return null
    }
    
    if (!selectedCourse) {
      return null
    }

    return selectedCourse.courseSections
        .slice()
        .sort((a, b) => {
          return parseInt(a.position) - parseInt(b.position);
        })
        .map((item) => {
          return (
            <Row>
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
                    <Button outline color="danger" className='btn-icon me-1' onClick={() => dispatch(classCourseShare({
                      classId,
                      type: 'section',
                      sectionId: item.id
                    }))}>
                      Надати доступ до всіх уроків
                    </Button>
                    <hr />
                    {item.courseLessons.slice().sort((a, b) => { return parseInt(a.position) - parseInt(b.position); }).map((lesson, index2) => {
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
                              <Button outline color="danger" className='btn-icon me-1' id={`school-admin-classes-lessons-view-${lesson.id}`} onClick={() => {
                                dispatch(getClassCourseLesson({
                                  lessonId: lesson.id,
                                  courseId: selectedCourse.id
                                }))
                              }}>
                                <Eye size={18} />
                              </Button>
                              <UncontrolledTooltip placement='top' target={`school-admin-classes-lessons-view-${lesson.id}`}>
                                Переглянути
                              </UncontrolledTooltip>
                              <Button outline color="danger" className='btn-icon me-1' onClick={() => dispatch(classCourseShare({
                                classId,
                                type: 'lesson',
                                lessonId: lesson.id
                              }))}>
                                Надати доступ
                              </Button>
                              
                              <Button outline color="danger" className='btn-icon' onClick={() => {
                                dispatch(attachCourseLesson({
                                  lessonId: lesson.id
                                }))
                              }}>
                                Закріпити урок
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
        })    
  }

  const renderLessonsKalynaAcademy = () => {
    const selectedCourse = store.kalynaAcademy.find(item => item.id === store.selectedCourse)
    
    return selectedCourse.courseSections
        .slice()
        .sort((a, b) => {
          return parseInt(a.position) - parseInt(b.position);
        })
        .map((item) => {
          return (
            <Row>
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
                    <Button outline color="danger" className='btn-icon me-1' onClick={() => dispatch(classCourseShare({
                      classId,
                      type: 'section',
                      sectionId: item.id
                    }))}>
                      Надати доступ до всіх уроків
                    </Button>
                    <hr />
                    {item.courseLessons.slice().sort((a, b) => { return parseInt(a.position) - parseInt(b.position); }).map((lesson, index2) => {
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
                              <Button outline color="danger" className='btn-icon me-1' onClick={() => {
                                dispatch(getClassCourseLesson({
                                  lessonId: lesson.id,
                                  courseId: selectedCourse.id
                                }))
                              }}>
                                <Eye size={18} />
                              </Button>
                              <Button outline color="danger" className='btn-icon me-1' onClick={() => dispatch(classCourseShare({
                                classId,
                                type: 'lesson',
                                lessonId: lesson.id
                              }))}>
                                Надати доступ
                              </Button>
                              
                              <Button outline color="danger" className='btn-icon' onClick={() => {
                                dispatch(attachCourseLesson({
                                  lessonId: lesson.id
                                }))
                              }}>
                                Закріпити урок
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
        })    
  }

  const renderLessonLoading = () => {
    return (
      <Spinner />
    )
  }

  const renderExerciseHeader = (exercise, exerciseIndex, exerciseLessonSectionIndex) => {
    return (
      <Fragment>
        <Row>
          {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
            <span className='d-block text-start'>
              <h4><Badge color='primary'>{exerciseLessonSectionIndex + 1}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
            </span>
          )}
        </Row>

      </Fragment>
    )
  }

  const renderExerciseFooter = () => {
    return (
      <Fragment>
        <div className='divider'></div>
      </Fragment>
    )
  }

  const renderExercise = (exercise, exerciseIndex, exerciseNativeIndex) => {
    const exerciseLessonSectionIndex = store
      ?.selectedLesson
      ?.sections
      ?.find(section => section.id === store?.selectedLessonSection)
        ?.position || 0

    const Exercise = getExercise(exercise.type)

    return (
      <Fragment>
        { renderExerciseHeader(exercise, exerciseIndex, exerciseLessonSectionIndex) }

        <Exercise
          key={`courses-modal-${store.selectedLesson.id}-s-${store.selectedLessonSection}-e-${exercise.id}`}
          exercise={exercise}
          exerciseNativeIndex={exerciseNativeIndex}
          exerciseSettings={[]}
          exerciseUserAnswers={null}
          exerciseLessonSectionIndex={exerciseLessonSectionIndex}
          selectedSection={store?.selectedLessonSection}
          userRole={user.role}
          readOnly={true}
          setAnswer={() => {}}
          addToVocabulary={() => {}}
        />

        { renderExerciseFooter() }
      </Fragment>
    )
  }

  let exerciseIndex = 0;

  const renderLesson = () => {
    return (
      <Fragment>
        <div className='invoice-add-wrapper'>
          <Row className='invoice-add'>
            <Col xl={8} md={8} sm={12}>
              <Fragment>
                <Card className='invoice-preview-card'>
                  <CardBody className='invoice-padding'>
                    { store
                        ?.selectedLesson
                        ?.sections
                        ?.find(section => section.id === store?.selectedLessonSection)
                        ?.exercises
                        ?.slice()
                        ?.sort((a, b) => {
                          return parseInt(a.position) - parseInt(b.position);
                        })
                        ?.map((exercise, exerciseNativeIndex) => {
                          if (
                            exercise.name &&
                            exercise.name !== '' &&
                            exercise.name !== '<p></p>' &&
                            exercise.name !== '<p></p>\n' &&
                            exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== ''
                          ) {
                            exerciseIndex++;
                          }
                      
                          return renderExercise(exercise, exerciseIndex, exerciseNativeIndex)
                        })
                    }
                  </CardBody>
                </Card>
              </Fragment>
            </Col>
            <Col xl={4} md={4} sm={12}>
            <Fragment>
              <Card className='invoice-action-wrapper'>
                <CardBody>
                  
                  <ListGroup block className='mb-75'>
                    { store?.selectedLesson?.sections?.filter(section => !section.isHomework).map((section) => (
                      <ListGroupItem className='d-flex justify-content-between align-items-center'>
                        <span onClick={() => { 
                          dispatch(setSelectedLessonSection(section.id)) 
                        }}>
                          {store?.selectedLessonSection === section.id ? <b>{section.name}</b> : section.name }
                        </span>
                        
                      </ListGroupItem>
                    ))}
  
                  </ListGroup>
                </CardBody>
              </Card>
              
            </Fragment>
            <Fragment>
              <Card className='invoice-action-wrapper'>
                <CardBody>
                  
                  <ListGroup block className='mb-75'>
                    { store?.selectedLesson?.sections?.filter(section => section.isHomework)?.map((section) => (
                      <ListGroupItem className='d-flex justify-content-between align-items-center'>
                        <span onClick={() => { 
                          dispatch(setSelectedLessonSection(section.id)) 
                        }}>
                          {store?.selectedLessonSection === section.id ? <b>{section.name}</b> : section.name }
                        </span>
                        
                      </ListGroupItem>
                    ))}
  
                  </ListGroup>
                </CardBody>
              </Card>
              
            </Fragment>
            
            </Col>
          </Row>
        </div>
        
  
      </Fragment>
    )
  }

  return (
    <Modal
        isOpen={store.isModalOpened}
        toggle={() => dispatch(closeModal())}
        className={`modal-dialog-centered modal-fullscreen`}
      >
        <ModalHeader toggle={() => dispatch(closeModal())}>
          <Nav className='justify-content-center' tabs>
            <NavItem>
              <NavLink
                active={activeTab === 'ownCourses'}
                onClick={() => {
                  toggleTab('ownCourses')
                }}
              >
                Мої курси
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink
                active={activeTab === 'kalynaAcademy'}
                onClick={() => {
                  toggleTab('kalynaAcademy')
                }}
              >
                KALYNA Academy
              </NavLink>
            </NavItem>
          </Nav>
        </ModalHeader>
        <ModalBody>
          <Fragment>
            <TabContent className='py-50' activeTab={activeTab}>
              <TabPane tabId='ownCourses'>
                { activeTab === 'ownCourses' && store.data.length > 0 && !store.selectedCourse && renderCourses()}
                { activeTab === 'ownCourses' && store.data.length > 0 && store.selectedCourse && !store.selectedLesson && !store.isLessonLoading && renderLessons()}
                { activeTab === 'ownCourses' && store.data.length > 0 && store.selectedCourse && !store.selectedLesson && store.isLessonLoading && renderLessonLoading()}
                { activeTab === 'ownCourses' && store.data.length > 0 && store.selectedCourse && store.selectedLesson && renderLesson()}
              </TabPane>
              <TabPane tabId='kalynaAcademy'>
                { activeTab === 'kalynaAcademy' && store.kalynaAcademy.length > 0 && !store.selectedCourse && renderCoursesKalynaAcademy()}
                { activeTab === 'kalynaAcademy' && store.kalynaAcademy.length > 0 && store.selectedCourse && !store.selectedLesson && !store.isLessonLoading && renderLessonsKalynaAcademy()}
                { activeTab === 'kalynaAcademy' && store.kalynaAcademy.length > 0 && store.selectedCourse && !store.selectedLesson && store.isLessonLoading && renderLessonLoading()}
                { activeTab === 'kalynaAcademy' && store.kalynaAcademy.length > 0 && store.selectedCourse && store.selectedLesson && renderLesson()}
              </TabPane>
            </TabContent>
          </Fragment>
        </ModalBody>
        <ModalFooter>
          <Button color='primary' onClick={() => dispatch(getBack())} outline>
            {'< Повернутись'}
          </Button>
          {
            store.selectedLesson && (
              <Button
                color='primary'
                onClick={() => dispatch(classCourseShare({
                  classId,
                  type: 'lesson',
                  lessonId: store.selectedLesson.id
                }))}
                outline
              >
                {'Надати доступ'}
              </Button>
            )
          }
          {
            store.selectedLesson && (
              <Button 
                color='primary'
                onClick={() => dispatch(attachCourseLesson({ lessonId: store.selectedLesson.id}))}
                outline
              >
                Закріпити урок
              </Button>
            )
          }
          
          <Button color='primary' onClick={() => dispatch(closeModal())} outline>
            Закрити
          </Button>
        </ModalFooter>
      </Modal>
  )
}

export default CoursesModal