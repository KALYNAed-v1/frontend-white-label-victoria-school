// ** React Imports
import React, { Fragment, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import parse from 'html-react-parser'

// ** Store & Actions
import { useSelector, useDispatch } from 'react-redux'
import { ArrowLeft } from 'react-feather'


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
  Badge
} from 'reactstrap'

import { addTeacherAnswer, getCourseLesson, setActiveCourseLessonSection } from './store'


import '@styles/react/libs/flatpickr/flatpickr.scss'
import '@styles/base/pages/app-invoice.scss'
import '@styles/react/libs/react-select/_react-select.scss'

import { getExercise } from "../../../_shared/exercises";


const CourseLessonView = () => {
  // ** Store Vars
  const store = useSelector(state => state.teacherCoursesLessonDetail)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user } = useSelector(state => state.auth)

  // ** Hooks
  const { courseId, id } = useParams()

  // ** Get suer on mount
  useEffect(() => {
    dispatch(getCourseLesson({
      courseId,
      lessonId: id
    }))
  }, [dispatch])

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
      ?.lesson
      ?.sections
      ?.find(section => section.id === store?.selectedSection)
        ?.position || 0

    const Exercise = getExercise(exercise.type)

    return (
      <Fragment>
        { renderExerciseHeader(exercise, exerciseIndex, exerciseLessonSectionIndex) }

        <Exercise
          key={`teacher-courses-${store.selectedLesson.lesson.id}-s-${store.selectedSection}-e-${exercise.id}`}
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

        { renderExerciseFooter() }
      </Fragment>
    )
  }

  let exerciseIndex = 0;

  return store.selectedLesson ? (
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
                      ?.map((exercise, exerciseNativeIndex) => {
                        if (
                          exercise.name &&
                          exercise.name !== '' &&
                          exercise.name !== '<p></p>' &&
                          exercise.name !== '<p></p>\n'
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
                  
                  {store.selectedLesson.lesson.sections.filter(section => !section.isHomework).map((section, i) => (
                    <ListGroupItem className='d-flex justify-content-between align-items-center'>
                      <span onClick={() => { dispatch(setActiveCourseLessonSection(section.id)) }}>
                        {store.selectedSection === section.id ? <b>{section.name}</b> : section.name }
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
                    {store.selectedLesson && store.selectedLesson.lesson.sections.filter(section => section.isHomework).map((section) => (
                      <ListGroupItem className='d-flex justify-content-between align-items-center'>
                        <span onClick={() => { 
                          dispatch(setSelectedLessonSection(section.id)) 
                        }}>
                          {store.selectedLessonSection === section.id ? <b>{section.name}</b> : section.name }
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
