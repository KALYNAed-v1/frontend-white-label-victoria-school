// ** React Imports
import React, { Fragment, useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import parse from 'html-react-parser'

// ** Store & Actions
import { useSelector, useDispatch } from 'react-redux'
import { ArrowLeft, X, Plus, ArrowUp, ArrowDown, Edit2, MoreVertical } from 'react-feather'

import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

import Spinner from '@src/@core/components/spinner/Loading-spinner'

// ** Reactstrap Imports
import {
  Row,
  Col,
  Alert,
  Button,
  Card,
  CardBody,
  ListGroup,
  ListGroupItem,
  Badge,
  UncontrolledButtonDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem
} from 'reactstrap'

import {
  closeCreateModal,
  openCreateModal,
  deleteLessonExercise,
  deleteLessonSection,
  editExercise,
  getCourseLesson,
  setActiveCourseLessonSection,
  addTeacherAnswer
} from './store'

import useApi from '@src/api'

import '@styles/react/libs/flatpickr/flatpickr.scss'
import '@styles/base/pages/app-invoice.scss'
import '@styles/react/libs/react-select/_react-select.scss'

import AddLessonSectionModal from './AddLessonSectionModal'
import AddLessonSectionHomeworkModal from './AddLessonSectionHomeworkModal'
import AddLessonExerciseModal from './AddLessonExerciseModal'
import EditLessonSectionModal from './EditLessonSectionModal'
import EditLessonExerciseModal from './EditLessonExerciseModal';
import CopyLessonExerciseModal from './CopyLessonExerciseModal';
import MoveLessonExerciseModal from './MoveLessonExerciseModal';
import { getExercise } from "../../../_shared/exercises";


const MySwal = withReactContent(Swal)

const CourseLessonView = () => {
  const [showCreateSectionModal, setShowCreateSectionModal] = useState(false)
  const [showCreateSectionHomeworkModal, setShowCreateSectionHomeworkModal] = useState(false)
  const [showEditSectionModal, setShowEditSectionModal] = useState(false)
  const [selectedPosition, setSelectedPosition] = useState(0)
  const [editSelectedSection, setEditSelectedSection] = useState(null)
  const [sectionPosition, setSectionPoosition] = useState(1)

  // ** Store Vars
  const store = useSelector(state => state.schoolAdminCoursesLessonDetail)
  const { user } = useSelector(state => state.auth)
  const { school } = useSelector(state => state.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  // ** Hooks
  const { courseId, id } = useParams()
  const [selectedExercise, setSelectedExercise] = useState(null)
  const [selectedExerciseMove, setSelectedExerciseMove] = useState(null)

  // ** Get suer on mount
  useEffect(() => {
    console.log(courseId, id)
    dispatch(getCourseLesson({
      courseId,
      lessonId: id
    }))
  }, [courseId, id])

  useEffect(() => {
    if (store.selectedLesson && store.selectedLesson.lesson) {
      const selectedSectionForPosition = store.selectedLesson.lesson.sections.find(section => section.id === store.selectedSection)

      if (selectedSectionForPosition) {
        setSectionPoosition(parseInt(selectedSectionForPosition.position) + 1)
      }
    }              
  }, [store.selectedSection])        
                    

  if (store.isLoading) {
    return (
      <div className='invoice-add-wrapper'>
        <Row className='invoice-add'>
          <Col xl={8} md={8} sm={12}>
            <Fragment>
              <Card className='invoice-preview-card'>
                <CardBody className='invoice-padding'>
                  <Spinner />
                </CardBody>
              </Card>
            </Fragment>
          </Col>
        </Row>
      </div>
    )
  }


  const handeUpExercise = (courseId, lessonId, sectionId, exerciseId) => {
    useApi
      .schoolAdminUpLessonExercise(courseId, lessonId, sectionId, exerciseId)
      .then(() => {
        dispatch(getCourseLesson({
          courseId,
          lessonId
        }))
      })
      .catch(err => {
        toast.error(err.response.data.message || err, {
          duration: 5000
        })
      })
  }

  const handeDownExercise = (courseId, lessonId, sectionId, exerciseId) => {
    useApi
      .schoolAdminDownLessonExercise(courseId, lessonId, sectionId, exerciseId)
      .then(() => {
        dispatch(getCourseLesson({
          courseId,
          lessonId
        }))
      })
      .catch(err => {
        toast.error(err.response.data.message || err, {
          duration: 5000
        })
      })
  }

  const handeUpSection = (courseId, lessonId, sectionId) => {
    useApi
      .schoolAdminUpLessonSection(courseId, lessonId, sectionId)
      .then(() => {
        dispatch(getCourseLesson({
          courseId,
          lessonId
        }))
      })
      .catch(err => {
        toast.error(err.response.data.message || err, {
          duration: 5000
        })
      })
  }

  const handeDownSection = (courseId, lessonId, sectionId) => {
    useApi
      .schoolAdminDownLessonSection(courseId, lessonId, sectionId)
      .then(() => {
        dispatch(getCourseLesson({
          courseId,
          lessonId
        }))
      })
      .catch(err => {
        toast.error(err.response.data.message || err, {
          duration: 5000
        })
      })
  }

  const handleEditLessonSectionClick = (section) => {
    setEditSelectedSection(section)
    setShowEditSectionModal(true)
  }

  const handleDeleteLessonSectionClick = (courseId, lessonId, sectionId) => {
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
        dispatch(deleteLessonSection({courseId, lessonId, sectionId}))
      }
    })
  }

  const handleDeleteLessonExerciseClick = (courseId, lessonId, sectionId, exerciseId) => {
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
        dispatch(deleteLessonExercise({ courseId, lessonId, sectionId, exerciseId }))
      }
    })
  }

  const setAnswer = (exercise, data) => {
    let payload = {
      exerciseId: exercise.id,
    }

    switch(exercise.type) {
      case 'article':
        payload.isMultipleAnswers = false
        payload.answer = data.answer
        break;

      case 'fill_in_gaps_from_box':
        if (parseInt(data.answer.answer) !== parseInt(data.answer.position)) {
          const correctAnswer = exercise.data.fill_in_gaps_from_box.words.length > 0 ?
            exercise.data.fill_in_gaps_from_box.words.find(w => parseInt(w.position) === parseInt(data.answer.position)) :
            null;

          const currentAnswer = exercise.data.fill_in_gaps_from_box.words.length > 0 ?
            exercise.data.fill_in_gaps_from_box.words.find(w => parseInt(w.position) === parseInt(data.answer.answer)) :
            null;

          if (correctAnswer && currentAnswer && correctAnswer.word.trim().toLowerCase() === currentAnswer.word.trim().toLowerCase()) {
            payload.answer = {
              answer: correctAnswer.position,
              position: correctAnswer.position
            }
          } else {
            payload.answer = data.answer
          }
        } else {
          payload.answer = data.answer
        }

        payload.isMultipleAnswers = true

        break;

      case 'true_false':
        payload.isMultipleAnswers = true
        payload.answer = data.answer
        break;

      case 'choose_correct_option':
        payload.isMultipleAnswers = true
        payload.answer = data.answer
        break;

      case 'fill_in_gaps':
        payload.isMultipleAnswers = true
        payload.answer = data.answer
        break;

      case 'match_the_words':
        payload.isMultipleAnswers = true
        payload.answer = data.answer
        break;

      case 'word_order':
        payload.isMultipleAnswers = true
        payload.answer = data.answer
        break;

      case 'label_the_pictures':
        payload.isMultipleAnswers = true
        payload.answer = data.answer
        break;

      case 'sort_into_columns':
        payload.isMultipleAnswers = true
        payload.answer = data.answer
        break;

      case 'sort_sentences':
        payload.isMultipleAnswers = true
        payload.answer = data.answer
        break;

      case 'test':
        payload.isMultipleAnswers = true

        if (data.isMultiple) {
          payload.isMultipleTest = true
          payload.answer = data.answer
        } else {
          payload.answer = data.answer
        }
        break;
    }

    dispatch(addTeacherAnswer(payload))
  }

  const renderExerciseFooter = (exerciseNativeIndex) => {
    
    return (school.key === 'tec' && store.selectedLesson.lesson.isKalynaAcademy) || !store.selectedLesson.lesson.isKalynaAcademy ? (
      <div className='divider'>
        <div className='divider-text'>
        <Button
          color='primary'
          outline
          onClick={() => {
            setSelectedPosition(exerciseNativeIndex + 1)
            dispatch(openCreateModal())
          }}
        >
          <Plus size={12} />
        </Button>
        </div>
      </div>
    ) : (<div className='divider'></div>)
  }

  const renderCreateButtonWhenNoExercises = () => {
    if (
      store
        ?.selectedLesson
        ?.lesson
        ?.sections
        ?.find(section => section.id === store.selectedSection)
        ?.exercises
        ?.length === 0
    ) {
      return (school.key === 'tec' && store.selectedLesson.lesson.isKalynaAcademy) || !store.selectedLesson.lesson.isKalynaAcademy ? (
        <Button 
          color='primary'
          outline
          onClick={() => {
            setSelectedPosition(0)
            dispatch(openCreateModal())
          }}
        >
          Додати вправу
        </Button>
      ) : null
    }

    return null
  }

  const renderExerciseActions = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    let content = null

    if ((school.key === 'tec' && store.selectedLesson.lesson.isKalynaAcademy) || !store.selectedLesson.lesson.isKalynaAcademy) {
      content = (
        <span className='d-block text-end mb-1'>
          <UncontrolledButtonDropdown className='dropdown-icon-wrapper'>
            <DropdownToggle color='primary' className='btn-sm' outline caret={true}>
              <MoreVertical size={16} />
            </DropdownToggle>
            <DropdownMenu>
              {exerciseNativeIndex !== 0 && (
                <DropdownItem tag='a' onClick={() => handeUpExercise(
                  store.selectedLesson.lesson.courseId,
                  store.selectedLesson.lesson.id,
                  store.selectedSection,
                  exercise.id
                )}>Перемістити вгору</DropdownItem>
              )}
              {exerciseNativeIndex !== (exerciseNativeArrayLength) - 1 && (
                <DropdownItem tag='a' onClick={() => handeDownExercise(
                  store.selectedLesson.lesson.courseId,
                  store.selectedLesson.lesson.id,
                  store.selectedSection,
                  exercise.id
                )}>Перемістити вниз</DropdownItem>
              )}

              <DropdownItem tag='a' onClick={() => { setSelectedExercise(exercise.id)} }>Копіювати</DropdownItem>
              <DropdownItem tag='a' onClick={() => { setSelectedExerciseMove(exercise.id)} }>Перемістити</DropdownItem>
              <DropdownItem tag='a' onClick={() => dispatch(editExercise(exercise)) }>Редагувати</DropdownItem>
              <DropdownItem tag='a' onClick={() => handleDeleteLessonExerciseClick(
                store.selectedLesson.lesson.courseId,
                store.selectedLesson.lesson.id,
                store.selectedSection,
                exercise.id
              ) }>Видалити</DropdownItem>
            </DropdownMenu>
          </UncontrolledButtonDropdown>
        </span>
      )
    }

    if (school.key !== 'tec' && store.selectedLesson.lesson.isKalynaAcademy && school.canCopyFromKalynaAcademy) {
      content = (
        <span className='d-block text-end mb-1'>
          <UncontrolledButtonDropdown className='dropdown-icon-wrapper'>
            <DropdownToggle color='primary' className='btn-sm' outline caret={true}>
              <MoreVertical size={16} />
            </DropdownToggle>
            <DropdownMenu>
              <DropdownItem tag='a' onClick={() => { setSelectedExercise(exercise.id)} }>Копіювати</DropdownItem>
            </DropdownMenu>
          </UncontrolledButtonDropdown>
        </span>
      )
    }

    return content
  }

  const renderExerciseHeader = (
    exercise,
    exerciseIndex,
    exerciseNativeIndex,
    exerciseNativeArrayLength,
    exerciseLessonSectionIndex
  ) => {
    return (
      <Fragment>
        <Row>
          {
            exercise.name &&
            exercise.name !== ''&&
            exercise.name !== '<p></p>' &&
            exercise.name !== '<p></p>\n' &&
            exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' &&
            (
              <span className='d-block text-start'>
                <h4>
                  <Badge color='primary'>{exerciseLessonSectionIndex + 1}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}
                </h4>
              </span>
          )}
          { renderExerciseActions(exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength)}
        </Row>
      </Fragment>
    )
  }

  const renderExercise = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    const exerciseLessonSectionIndex = store
      ?.selectedLesson
      ?.lesson
      ?.sections
      ?.find(section => section.id === store?.selectedSection)
        ?.position || 0

    const Exercise = getExercise(exercise.type)

    return (
      <Fragment>
        { renderExerciseHeader(
          exercise,
          exerciseIndex,
          exerciseNativeIndex,
          exerciseNativeArrayLength,
          exerciseLessonSectionIndex
        ) }

        <Exercise
          key={`school-admin-courses-${store.selectedLesson.lesson.id}-s-${store.selectedSection}-e-${exercise.id}`}
          exercise={exercise}
          exerciseNativeIndex={exerciseNativeIndex}
          exerciseSettings={[]}
          exerciseUserAnswers={store.userAnswers[exercise.id]}
          exerciseLessonSectionIndex={exerciseLessonSectionIndex}
          selectedSection={store?.selectedSection}
          userRole={user.role}
          readOnly={false}
          setAnswer={setAnswer}
          addToVocabulary={() => {}}
        />

        { renderExerciseFooter(exerciseNativeIndex) }
      </Fragment>
    )
  }

  let exerciseIndex = 0;

  return store.selectedLesson !== null && store.selectedLesson !== undefined ? (
    <Fragment>
      <Row className='mb-1'>
        <Col xs={12}>
          <Button.Ripple className='btn-icon' outline color='primary' onClick={() => {
            navigate(`/courses/${courseId}`)
          }}>
            <ArrowLeft size={16} />
          </Button.Ripple>
        </Col>
      </Row>
      <div className='invoice-add-wrapper'>
        <Row className='invoice-add'>
          <Col xl={8} md={8} sm={12}>
            <Fragment>
              <Card className='invoice-preview-card'>
                <CardBody className='invoice-padding'>
                  {
                    store
                      ?.selectedLesson
                      ?.lesson
                      ?.sections
                      ?.find(section => section.id === store.selectedSection)
                      ?.exercises
                      ?.slice()
                      ?.sort((a, b) => {
                        return parseInt(a.position) - parseInt(b.position);
                      })
                      ?.map((exercise, exerciseNativeIndex, exerciseNativeArray) => {
                        if (
                          exercise.name &&
                          exercise.name !== '' &&
                          exercise.name !== '<p></p>' &&
                          exercise.name !== '<p></p>\n' &&
                          exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== ''
                        ) {
                          exerciseIndex++;
                        }

                        return renderExercise(exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArray.length)
                      })
                  }

                  {
                    renderCreateButtonWhenNoExercises()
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
                    
                    {store.selectedLesson.lesson.sections.filter(section => !section.isHomework).map((section, i) => (
                      <ListGroupItem className='d-flex justify-content-between align-items-center'>
                        <span onClick={() => { dispatch(setActiveCourseLessonSection(section.id)) }}>
                          {store.selectedSection === section.id ? <b>{section.name}</b> : section.name }
                        </span>

                        {
                          (school.key === 'tec' && store.selectedLesson.lesson.isKalynaAcademy) || !store.selectedLesson.lesson.isKalynaAcademy ? (
                            <Fragment>
                              <span>
                              {
                                store.selectedLesson.lesson.sections.filter(section => !section.isHomework).length > 1 && parseInt(section.position) !== 0 && (
                                  <ArrowUp size={16} onClick={() => handeUpSection(
                                    store.selectedLesson.lesson.courseId,
                                    store.selectedLesson.lesson.id,
                                    section.id
                                  )} style={{ marginRight: 5 }}/>
                                )
                              }

                              {
                                store.selectedLesson.lesson.sections.filter(section => !section.isHomework).length > 1 && parseInt(section.position) !== store.selectedLesson.lesson.sections.length - 1 && (
                                  <ArrowDown size={16} onClick={() => handeDownSection(
                                    store.selectedLesson.lesson.courseId,
                                    store.selectedLesson.lesson.id,
                                    section.id
                                  )} style={{ marginRight: 5 }}/>
                                )
                              }
                            
                              <Edit2 size={16} onClick={() => handleEditLessonSectionClick(
                                section
                              )} style={{ marginRight: 5 }}/>
                              <X size={16} onClick={() => handleDeleteLessonSectionClick(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                section.id
                              )}/>
                            </span>
                            </Fragment>
                          ) : null
                        }

                      
                        
                      </ListGroupItem>
                    ))}

                    {
                      (school.key === 'tec' && store.selectedLesson.lesson.isKalynaAcademy) || !store.selectedLesson.lesson.isKalynaAcademy ? (
                        <Button color='primary' block className='mt-75' onClick={() => setShowCreateSectionModal(true)}>
                          Додати розділ
                        </Button>
                      ) : null
                    }
                  </ListGroup>
                </CardBody>
              </Card>
              
            </Fragment>
            <Fragment>
              <Card className='invoice-action-wrapper'>
                <CardBody>
                  
                  <ListGroup block className='mb-75'>
                    
                    {store.selectedLesson.lesson.sections.filter(section => section.isHomework).map((section, i) => (
                      <ListGroupItem className='d-flex justify-content-between align-items-center'>
                        <span onClick={() => { dispatch(setActiveCourseLessonSection(section.id)) }}>
                          {store.selectedSection === section.id ? <b>{section.name}</b> : section.name }
                        </span>

                        {
                          (school.key === 'tec' && store.selectedLesson.lesson.isKalynaAcademy) || !store.selectedLesson.lesson.isKalynaAcademy ? (
                            <Fragment>
                              <span>
                              <Edit2 size={16} onClick={() => handleEditLessonSectionClick(
                                section
                              )} style={{ marginRight: 5 }}/>
                              <X size={16} onClick={() => handleDeleteLessonSectionClick(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                section.id
                              )}/>
                            </span>
                            </Fragment>
                          ) : null
                        }

                      
                        
                      </ListGroupItem>
                    ))}

                    {
                      ((school.key === 'tec' && store.selectedLesson.lesson.isKalynaAcademy) || !store.selectedLesson.lesson.isKalynaAcademy) && store.selectedLesson.lesson.sections.filter(section => section.isHomework).length === 0 ? (
                        <Button color='primary' block className='mt-75' onClick={() => setShowCreateSectionHomeworkModal(true)}>
                          Додати домашню роботу
                        </Button>
                      ) : null
                    }
                  </ListGroup>
                </CardBody>
              </Card>
              
            </Fragment>
          </Col>
        </Row>
      </div>
      <AddLessonSectionModal
        show={showCreateSectionModal}
        closeCreateModal={() => setShowCreateSectionModal(false)}
        //createCourseSection={createCourseSection}
        lesson={store.selectedLesson.lesson}
      />
      <AddLessonSectionHomeworkModal
        show={showCreateSectionHomeworkModal}
        closeCreateModal={() => setShowCreateSectionHomeworkModal(false)}
        //createCourseSection={createCourseSection}
        lesson={store.selectedLesson.lesson}
      />
      <AddLessonExerciseModal
        show={store.isCreateModalOpened}
        closeCreateModal={() => {
          dispatch(closeCreateModal())
          setSelectedPosition(0)
        }}
        //createCourseSection={createCourseSection}
        lesson={store.selectedLesson.lesson}
        section={store.selectedSection}
        selectedPosition={selectedPosition}
      />
      <EditLessonExerciseModal
        closeCreateModal={() => {
          dispatch(editExercise(null))
        }}
        //createCourseSection={createCourseSection}
        lesson={store.selectedLesson.lesson}
        section={store.selectedSection}
        selectedPosition={selectedPosition}
        store={store}
      />

      <EditLessonSectionModal
        show={showEditSectionModal}
        closeModal={() => {
          setEditSelectedSection(null)
          setShowEditSectionModal(false)
        }}
        lesson={store.selectedLesson.lesson}
        editSelectedSection={editSelectedSection}
      />

      <CopyLessonExerciseModal
        show={selectedExercise !== null}
        closeModal={() => {
          setSelectedExercise(null)
        }}
        exerciseId={selectedExercise}
      />

      <MoveLessonExerciseModal
        show={selectedExerciseMove !== null}
        closeModal={() => {
          setSelectedExerciseMove(null)
        }}
        exerciseId={selectedExerciseMove}
        getCourseLesson={() => {
          dispatch(getCourseLesson({
            courseId,
            lessonId: store.selectedLesson.lesson.id
          }))
        }}
      />
    </Fragment>
  ) : (
    <Alert color='danger'>
      <h4 className='alert-heading'>Уроку не існує</h4>
      <div className='alert-body'>
        Уроку з ідентифікатором: {id} не існує. Перейти на список всіх курсів: <Link to='/courses'>Список курсів</Link>
      </div>
    </Alert>
  )
}
export default CourseLessonView
