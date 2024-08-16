// ** React Imports
import React, { Fragment, useEffect, useRef, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import * as uuid from 'uuid'
import toast from 'react-hot-toast'
import LineTo from 'react-lineto';
import parse from 'html-react-parser'

// ** Store & Actions
import { useSelector, useDispatch } from 'react-redux'
import { Search, Inbox, Camera, ArrowLeft, X, Plus, Eye, Edit, Mic, ArrowUp, ArrowDown, Edit2, Clipboard } from 'react-feather'

import Swal from 'sweetalert2'
import Select from 'react-select'
import withReactContent from 'sweetalert2-react-content'
import ReactPlayer from 'react-player'
import AudioPlayer from 'react-h5-audio-player'

import { selectThemeColors } from '@utils'
import Spinner from '@src/@core/components/spinner/Loading-spinner'

// ** Reactstrap Imports
import { Row, Col, Alert, Button, Card, CardBody, Input, ListGroup, ListGroupItem, Badge, Label, UncontrolledTooltip, CardTitle } from 'reactstrap'
import { closeCreateModal, openCreateModal, deleteLessonExercise, deleteLessonSection, editExercise, getCourseLesson, setActiveCourseLessonSection } from './store'

import useApi from '@src/api'

import '@styles/react/libs/flatpickr/flatpickr.scss'
import 'react-h5-audio-player/lib/styles.css'
import '@styles/base/pages/app-invoice.scss'
import '@styles/react/libs/react-select/_react-select.scss'
import AddLessonSectionModal from './AddLessonSectionModal'
import AddLessonExerciseModal from './AddLessonExerciseModal'
import EditLessonSectionModal from './EditLessonSectionModal'
import EditLessonExerciseModal from './EditLessonExerciseModal';
import reactStringReplace from 'react-string-replace';
import CopyLessonExerciseModal from './CopyLessonExerciseModal';

export const escapedNewLineToLineBreakTag = (string) => {
  if (!string) {
    return ''
  }

  return string.split('\n').map((item, index) => {
    return (index === 0) ? item : [<br key={index} />, item]
  })
}

const MySwal = withReactContent(Swal)

const CourseLessonView = () => {
  const [showCreateSectionModal, setShowCreateSectionModal] = useState(false)
  const [showCreateExerciseModal, setShowCreateExerciseModal] = useState(false)
  const [showEditSectionModal, setShowEditSectionModal] = useState(false)
  const [selectedPosition, setSelectedPosition] = useState(0)
  const [editSelectedSection, setEditSelectedSection] = useState(null)
  const [sectionPosition, setSectionPoosition] = useState(1)

  // ** Store Vars
  const store = useSelector(state => state.schoolAdminCoursesLessonDetail)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  // ** Hooks
  const { courseId, id } = useParams()
  const [selectedExercise, setSelectedExercise] = useState(null)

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

  const renderFillInGapsInline = (content) => {
    return content;

    return (
      <span style={{ display: 'inline-block', marginTop: 8 }}>
        {content}
      </span>
    )
  }

  const renderFillInGapsSentence = (sentence) => {
    if (sentence.text === '') {
      return <br/>;
    }

    let counter = -1;
    let parts = (sentence.text + '[end]').split('$input');

    parts = parts.map((part) => part.trim()).map((part) => {
      if (part.includes('[end]')) {
        return (
          
            parse(part.replace('[end]', ''))
          
        );
      }

      const randKey = `fill-in-gaps-${uuid.v4()}`
      counter++;

      return (
        <Row>
          {parse(part)}
          <Input
            type='text'
            size={'sm'}
            style={{
              width: 100,
              display: 'inline-block',
              marginLeft: 8,
              marginRight: 8
            }}
            id={randKey}
          />
          <UncontrolledTooltip placement='top' target={randKey}>
            {
              sentence.words[counter].hint !== '' ? 
                sentence.words[counter].hint :
                sentence.words[counter].words[0]
            }
          </UncontrolledTooltip>

        </Row>
      );
    })

    return (parts)
  }

  const renderTest = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <Fragment>
        {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
          <span className='d-block text-start'>
            <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
          </span>
        )}
        <span className='d-block text-end mb-1'>
          {exerciseNativeIndex !== 0 && (
            <ArrowUp size={16} onClick={() => handeUpExercise(
              store.selectedLesson.lesson.courseId,
              store.selectedLesson.lesson.id,
              store.selectedSection,
              exercise.id
            )} />
          )}

          {exerciseNativeIndex !== (exerciseNativeArrayLength) - 1 && (
            <ArrowDown size={16} onClick={() => handeDownExercise(
              store.selectedLesson.lesson.courseId,
              store.selectedLesson.lesson.id,
              store.selectedSection,
              exercise.id
            )} />
          )}
          {/* <Clipboard size={16} onClick={() => {
                              setSelectedExercise(exercise.id)
                            }} /> */}

                            <Edit2 size={16} onClick={() => dispatch(editExercise(exercise))} />
          <X size={16} onClick={() => handleDeleteLessonExerciseClick(
            store.selectedLesson.lesson.courseId,
            store.selectedLesson.lesson.id,
            store.selectedSection,
            exercise.id
          )} />
        </span>
        
        {
          exercise.data.test.map(question => {
            return (
              <Fragment>
                <span className='d-block text-start mt-2'>
                    <h5>{question.index+1}. {question.text}</h5>
                </span>
                {
                  question.answers.map((qa) => {
                    let elem = null

                    if (question.answers.filter(qaf => qaf.isCorrect).length > 1) {
                      if (qa.isCorrect) {
                        elem = (
                          <div className='form-check form-check-inline form-check-success'>
                            <Input type='checkbox' defaultChecked />
                            <Label className='form-check-label'>
                              {qa.answer}
                            </Label>
                          </div>
                        )
                      } else {
                        elem = (
                          <div className='form-check form-check-inline'>
                            <Input type='checkbox' />
                            <Label className='form-check-label'>
                              {qa.answer}
                            </Label>
                          </div>
                        )
                      }

                    } else {
                      if (qa.isCorrect) {
                        elem = (
                          <div className='form-check form-check-success'>
                            <Input type='radio' defaultChecked />
                            <Label className='form-check-label'>
                              {qa.answer}
                            </Label>
                          </div>
                        )
                      } else {
                        elem = (
                          <div className='form-check'>
                            <Input type='radio' />
                            <Label className='form-check-label'>
                              {qa.answer}
                            </Label>
                          </div>
                        )
                      }
                    }
                    return (
                      <Row className='mt-1 d-block text-start'>
                        { elem }
                      </Row>
                    )
                  })
                }
              </Fragment>
            )

          })
        }
          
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
        
      </Fragment>
    )
  }


  const renderTrueFalse = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <Fragment>
        {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
          <span className='d-block text-start'>
            <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
          </span>
        )}
        <span className='d-block text-end mb-1'>
          {exerciseNativeIndex !== 0 && (
            <ArrowUp size={16} onClick={() => handeUpExercise(
              store.selectedLesson.lesson.courseId,
              store.selectedLesson.lesson.id,
              store.selectedSection,
              exercise.id
            )} />
          )}

          {exerciseNativeIndex !== (exerciseNativeArrayLength) - 1 && (
            <ArrowDown size={16} onClick={() => handeDownExercise(
              store.selectedLesson.lesson.courseId,
              store.selectedLesson.lesson.id,
              store.selectedSection,
              exercise.id
            )} />
          )}
          {/* <Clipboard size={16} onClick={() => {
                              setSelectedExercise(exercise.id)
                            }} /> */}

                            <Edit2 size={16} onClick={() => dispatch(editExercise(exercise))} />
          <X size={16} onClick={() => handleDeleteLessonExerciseClick(
            store.selectedLesson.lesson.courseId,
            store.selectedLesson.lesson.id,
            store.selectedSection,
            exercise.id
          )} />
        </span>
        
          <Row>
            {exercise.data.true_false.map((prediction, i) => {
              return (
                <Fragment>
                  <span className='d-block text-start'>
                    <h5>{i+1}. {prediction.sentence}</h5>
                  </span>

                  <Row className='justify-content-around mt-1'>
                    <Col md={4}>
                      <Card className={`bg-transparent justify-content-center border-${parseInt(prediction.state) === 1 ? 'success' : 'secondary'} shadow-none`}>
                        <CardBody>
                          <CardTitle className="" tag='span'>ПРАВДА</CardTitle>
                        </CardBody>
                      </Card>
                    </Col>
                    <Col md={4}>
                      <Card className={`bg-transparent border-${parseInt(prediction.state) === 0 ? 'success' : 'secondary'} shadow-none`}>
                        <CardBody>
                          <CardTitle tag='span'>НЕПРАВДА</CardTitle>
                        </CardBody>
                      </Card>
                    </Col>
                  </Row>
                </Fragment>
              )
            })}
          </Row>
          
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
        
      </Fragment>
    )
  }

  const renderMatchTheWords = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <Fragment>
        {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
          <span className='d-block text-start'>
            <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
          </span>
        )}
        <span className='d-block text-end mb-1'>
          {exerciseNativeIndex !== 0 && (
            <ArrowUp size={16} onClick={() => handeUpExercise(
              store.selectedLesson.lesson.courseId,
              store.selectedLesson.lesson.id,
              store.selectedSection,
              exercise.id
            )} />
          )}

          {exerciseNativeIndex !== (exerciseNativeArrayLength) - 1 && (
            <ArrowDown size={16} onClick={() => handeDownExercise(
              store.selectedLesson.lesson.courseId,
              store.selectedLesson.lesson.id,
              store.selectedSection,
              exercise.id
            )} />
          )}
          {/* <Clipboard size={16} onClick={() => {
                              setSelectedExercise(exercise.id)
                            }} /> */}

                            <Edit2 size={16} onClick={() => dispatch(editExercise(exercise))} />
          <X size={16} onClick={() => handleDeleteLessonExerciseClick(
            store.selectedLesson.lesson.courseId,
            store.selectedLesson.lesson.id,
            store.selectedSection,
            exercise.id
          )} />
        </span>
        
          <Row>
            {exercise.data.match_the_words.map((word) => {
              return (
                <Fragment>
                  <Col md={12} className='row' style={{alignItems: 'center'}}>
                    <Col md='6' xl='6'>
                      <Card className={`bg-transparent border-success shadow-none match-the-words-${exerciseNativeIndex}-${word.index}-left`}>
                        <CardBody>
                          <CardTitle tag='h6'>{word.words.left}</CardTitle>
                        </CardBody>
                      </Card>
                    </Col>
                    <Col md='6' xl='6'>
                      <Card className={`bg-transparent border-success shadow-none match-the-words-${exerciseNativeIndex}-${word.index}-right`}>
                        <CardBody>
                          <CardTitle tag='h6'>{word.words.right}</CardTitle>
                        </CardBody>
                      </Card>
                    </Col>
                    <LineTo fromAnchor="right" delay={100}
                    borderColor='#28c76f'
                        toAnchor="left"
                        block="true"
                        orientation="h" from={`match-the-words-${exerciseNativeIndex}-${word.index}-left`} to={`match-the-words-${exerciseNativeIndex}-${word.index}-right`} />
                  </Col>
                </Fragment>
              )
            })}
          </Row>
          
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
        
      </Fragment>
    )
  }

  const renderFillInGaps = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <Fragment>
        {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
          <span className='d-block text-start'>
            <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
          </span>
        )}
        <span className='d-block text-end mb-1'>
          {exerciseNativeIndex !== 0 && (
            <ArrowUp size={16} onClick={() => handeUpExercise(
              store.selectedLesson.lesson.courseId,
              store.selectedLesson.lesson.id,
              store.selectedSection,
              exercise.id
            )} />
          )}

          {exerciseNativeIndex !== (exerciseNativeArrayLength) - 1 && (
            <ArrowDown size={16} onClick={() => handeDownExercise(
              store.selectedLesson.lesson.courseId,
              store.selectedLesson.lesson.id,
              store.selectedSection,
              exercise.id
            )} />
          )}
          {/* <Clipboard size={16} onClick={() => {
                              setSelectedExercise(exercise.id)
                            }} /> */}

                            <Edit2 size={16} onClick={() => dispatch(editExercise(exercise))} />
          <X size={16} onClick={() => handleDeleteLessonExerciseClick(
            store.selectedLesson.lesson.courseId,
            store.selectedLesson.lesson.id,
            store.selectedSection,
            exercise.id
          )} />
        </span>
        
        <Row style={{
          lineHeight: '30px',
          textAlign: 'justify'
        }}>
          {
            exercise.data.fill_in_gaps.sentences.map((sentence, sentenceIndex) => {
              let currentPosition = -1;

              return (
                <p style={{ lineHeight: '40px' }}>
                  { parse(
                    sentence.text, 
                    { 
                      replace: (node) => {
                        if (node.type === 'text' && node.data.includes('$input')) {
                          const elem = reactStringReplace(node.data, "$input", (match, i) => {
                            currentPosition ++
                            const randKey = `fill-in-gaps-${exercise.id}-${sentenceIndex}-${currentPosition}`

                            return (
                              <>
                                <Input
                                  type='text'
                                  size={'sm'}
                                  isDisabled={false}
                                  style={{
                                    width: 100,
                                    display: 'inline-block',
                                    marginLeft: 8,
                                    marginRight: 8
                                  }}
                                  id={randKey}
                                />
                                
                                <UncontrolledTooltip placement='top' target={randKey}>
                                  {
                                    sentence.words[currentPosition].hint !== '' ? 
                                    sentence.words[currentPosition].hint :
                                    sentence.words[currentPosition].words[0]
                                  }
                                </UncontrolledTooltip>
                                
                              </>
                            );
                          })

                          return <span>{elem.map(el => (<span>{el}</span>))}</span>
                        }

                        return node
                      }
                    }
                    )
                  }
                </p>
              )
            })
          }
        </Row>
          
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
        
      </Fragment>
    )
  }

  const renderFillInGapsFromBoxInline = (content) => {
    return (
      <span style={{ display: 'inline-block', marginTop: 8 }}>
        {content}
      </span>
    )
  }

  const renderFillInGapsFromBoxSentences = (data) => {
    const sentences = data.text.split('\n')

    return sentences.map((sentence) => renderFillInGapsFromBoxInline(renderFillInGapsFromBoxSentence(data, sentence)))
  }

  const renderFillInGapsFromBoxSentence = (data, sentence) => {
    if (sentence === '') {
      return <br/>;
    }

    let parts = (sentence + '[end]').split('$select');

    parts = parts.map((part) => part.trim()).map((part) => {
      if (part.includes('[end]')) {
        return (
          <Fragment>
            {parse(part.replace('[end]', ''))}
          </Fragment>
        );
      }

      const randKey = `fill-in-gaps-from-box-${uuid.v4()}`

      return (
        <Fragment>
          {parse(part)}
          <div style={{ width: 150, display: 'inline-block', marginLeft: 5,
                marginRight: 5}}>                     
            <Select
              id={randKey}
              isClearable={false}
              menuPlacement='auto'
              className='react-select'
              classNamePrefix='select'
              options={data.words.map(option => ({
                value: option.position,
                label: option.word,
                color: 'red'
              }))}
              placeholder={''}
              theme={selectThemeColors}
              styles={{
                display: 'inline-block',
                marginLeft: 5,
                marginRight: 5
              }}
              maxMenuHeight={190}
              //defaultValue={exerciseTypeOptions[0]}
              onChange={() => {
                
              }}
            />
          </div>
          {/* <UncontrolledTooltip placement='top' target={randKey}>
            {
              sentence.words[counter].words && sentence.words[counter].words.find(w => w.isCurrect) ? 
              sentence.words[counter].words.find(w => w.isCurrect).word : ''
            }
          </UncontrolledTooltip> */}

        </Fragment>
      );
    })

    return (parts)
  }

  const renderFillInGapsFromBox = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    let currentPosition = -1;
    const data = exercise.data.fill_in_gaps_from_box
    let sentences = data.text.replace(/<br\s*\/?>/mg,"\n").split('\n')


    return (
      <Fragment>
        {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
          <span className='d-block text-start'>
            <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
          </span>
        )}
        <span className='d-block text-end mb-1'>
          {exerciseNativeIndex !== 0 && (
            <ArrowUp size={16} onClick={() => handeUpExercise(
              store.selectedLesson.lesson.courseId,
              store.selectedLesson.lesson.id,
              store.selectedSection,
              exercise.id
            )} />
          )}

          {exerciseNativeIndex !== (exerciseNativeArrayLength) - 1 && (
            <ArrowDown size={16} onClick={() => handeDownExercise(
              store.selectedLesson.lesson.courseId,
              store.selectedLesson.lesson.id,
              store.selectedSection,
              exercise.id
            )} />
          )}
          {/* <Clipboard size={16} onClick={() => {
                              setSelectedExercise(exercise.id)
                            }} /> */}

                            <Edit2 size={16} onClick={() => dispatch(editExercise(exercise))} />
          <X size={16} onClick={() => handleDeleteLessonExerciseClick(
            store.selectedLesson.lesson.courseId,
            store.selectedLesson.lesson.id,
            store.selectedSection,
            exercise.id
          )} />
        </span>
        
        <Row style={{
          lineHeight: '30px',
          textAlign: 'justify'
        }}>
          {
            sentences.map((sentence, sentenceIndex) => {
              //let currentPosition = -1;

              return (
                <p style={{ lineHeight: '40px' }}>
                  { parse(
                    sentence, 
                    { 
                      replace: (node) => {
                        if (node.type === 'text' && node.data.includes('$select')) {
                          

                          const elem = reactStringReplace(node.data, "$select", (match, i) => {
                            currentPosition ++
                            
                            const randKey = `fill-in-gaps-from-box-${exercise.id}-${sentenceIndex}-${currentPosition}`

                            const randOptions = Array.from(data.words).sort(() => Math.random() - 0.5).map(option => ({
                              value: option.position,
                              label: option.word,
                              color: 'red'
                            }))
                            
                            // const answers = store.userAnswers[exercise.id] ? store.userAnswers[exercise.id].filter(answer => answer.position === currentPosition) : []
                            let lastAnswerValue = null
                            let isDisabled = false
                            let borderColor = '#ededed'

                            // if (answers) {
                            //   if (answers.length > 0) {
                            //     lastAnswerValue = answers[answers.length-1]
                            //   }

                            //   if (answers.length > 2) {
                            //     isDisabled = true
                            //   }
                            // }

                            // if (lastAnswerValue) {
                            //   if (lastAnswerValue.position === lastAnswerValue.answer) {
                            //     borderColor = 'green !important;'
                            //   } else {
                            //     borderColor = 'red !important;'
                            //   }
                            // }
                      
                            return (
                              <>
                                <Select
                                  id={randKey}
                                  isClearable={false}
                                  isSearchable={false}
                                  isDisabled={false}
                                  menuPlacement='auto'
                                  className='react-select--inline'
                                  classNamePrefix='select'
                                  options={randOptions}
                                  placeholder={''}
                                  // value={lastAnswerValue ? randOptions.find((ro) => ro.value === lastAnswerValue.answer) : null}
                                  theme={selectThemeColors}
                                  styles={{
                                    borderColor: borderColor,
                                    boxShadow: 'none',
                                    menu: styles => ({ ...styles,                 
                                      width: "max-content",
                                      minWidth: "100%",
                                      borderColor,
                                      boxShadow: 'none',
                                    }),
                                    control: styles => ({
                                      ...styles,
                                      borderColor,
                                      boxShadow: 'none',
                                      "&:hover": {
                                        borderColor,
                                        boxShadow: 'none',
                                      },
                                      "&:focus": {
                                        borderColor,
                                        boxShadow: 'none',
                                      }
                                    })
                                  }}

                                  //defaultValue={exerciseTypeOptions[0]}
                                  //onChange={answerFillInGapsFromBox(exercise, currentPosition)}
                                />
                                <UncontrolledTooltip placement='top' target={randKey}>
                                  {
                                    randOptions.find((ro) => ro.value === currentPosition).label
                                  }
                                </UncontrolledTooltip>
                              </>
                            );
                          })

                          return <span>{elem.map(el => (<span>{el}</span>))}</span>
                        }

                        return node
                      }
                    }
                    )
                  }
                </p>
              )
            })
          }
        </Row>
          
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
        
      </Fragment>
    )
  }

  const renderChooseCorrectOption = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <Fragment>
        {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
          <span className='d-block text-start'>
            <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
          </span>
        )}
        <span className='d-block text-end mb-1'>
          {exerciseNativeIndex !== 0 && (
            <ArrowUp size={16} onClick={() => handeUpExercise(
              store.selectedLesson.lesson.courseId,
              store.selectedLesson.lesson.id,
              store.selectedSection,
              exercise.id
            )} />
          )}

          {exerciseNativeIndex !== (exerciseNativeArrayLength) - 1 && (
            <ArrowDown size={16} onClick={() => handeDownExercise(
              store.selectedLesson.lesson.courseId,
              store.selectedLesson.lesson.id,
              store.selectedSection,
              exercise.id
            )} />
          )}
          {/* <Clipboard size={16} onClick={() => {
                              setSelectedExercise(exercise.id)
                            }} /> */}

                            <Edit2 size={16} onClick={() => dispatch(editExercise(exercise))} />
          <X size={16} onClick={() => handleDeleteLessonExerciseClick(
            store.selectedLesson.lesson.courseId,
            store.selectedLesson.lesson.id,
            store.selectedSection,
            exercise.id
          )} />
        </span>
        
        <Row style={{
          lineHeight: '30px',
          textAlign: 'justify'
        }}>
          {
            exercise.data.choose_correct_option.sentences.map((sentence, sentenceIndex) => {
              let currentPosition = -1;

              return (
                <p style={{ lineHeight: '40px' }}>
                  { parse(
                    sentence.text, 
                    { 
                      replace: (node) => {
                        if (node.type === 'text' && node.data.includes('$select')) {
                          const elem = reactStringReplace(node.data, "$select", (match, i) => {
                            currentPosition ++
                            
                            const randKey = `choose-correct-option-${exercise.id}-${sentenceIndex}-${currentPosition}`

                            const randOptions = Array.from(sentence.words.find(w => w.position === currentPosition).words).sort(() => Math.random() - 0.5).map(option => ({
                              value: option.word,
                              label: option.word,
                              color: 'red'
                            }))
                            
                            let borderColor = '#ededed'

                            return (
                              <>
                                <Select
                                  id={randKey}
                                  isClearable={false}
                                  isSearchable={false}
                                  isDisabled={false}
                                  menuPlacement='auto'
                                  className='react-select--inline'
                                  classNamePrefix='select'
                                  options={randOptions}
                                  placeholder={''}
                                  //value={lastAnswerValue ? randOptions.find((ro) => ro.value === lastAnswerValue.answer) : null}
                                  theme={selectThemeColors}
                                  styles={{
                                    borderColor: borderColor,
                                    boxShadow: 'none',
                                    menu: styles => ({ ...styles,                 
                                      width: "max-content",
                                      minWidth: "100%",
                                      borderColor,
                                      boxShadow: 'none',
                                    }),
                                    control: styles => ({
                                      ...styles,
                                      borderColor,
                                      boxShadow: 'none',
                                      "&:hover": {
                                        borderColor,
                                        boxShadow: 'none',
                                      },
                                      "&:focus": {
                                        borderColor,
                                        boxShadow: 'none',
                                      }
                                    })
                                  }}

                                  //defaultValue={exerciseTypeOptions[0]}
                                  //onChange={answerChooseCorrectOption(exercise, sentenceIndex, currentPosition)}
                                />
                                <UncontrolledTooltip placement='top' target={randKey}>
                                  {
                                    sentence.words[currentPosition].words && sentence.words[currentPosition].words.find(w => w.isCurrect) ? 
                                    sentence.words[currentPosition].words.find(w => w.isCurrect).word : ''
                                  }
                                </UncontrolledTooltip>
                                
                              </>
                            );
                          })

                          return <span>{elem.map(el => (<span>{el}</span>))}</span>
                        }

                        return node
                      }
                    }
                    )
                  }
                </p>
              )
            })
          }
        </Row>
          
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
        
      </Fragment>
    )
  }

  const renderChooseCorrectOptionInline = (content) => {
    return (
      <span style={{ display: 'inline-block', marginTop: 8 }}>
        {content}
      </span>
    )
  }

  const renderChooseCorrectOptionSentence = (sentence) => {
    if (sentence.text === '') {
      return <br/>;
    }

    let counter = -1;
    let parts = (sentence.text + '[end]').split('$select');

    parts = parts.map((part) => part.trim()).map((part) => {
      if (part.includes('[end]')) {
        return (
          <Fragment>
            {parse(part.replace('[end]', ''))}
          </Fragment>
        );
      }

      const randKey = `choose-correct-option-${uuid.v4()}`
      counter++;

      const options = sentence.words[counter].words;

      return (
        <Fragment>
          {parse(part)}
          <div style={{ width: 150, display: 'inline-block', marginLeft: 5,
                marginRight: 5}}>                     
            <Select
              id={randKey}
              isClearable={false}
              menuPlacement='auto'
              className='react-select'
              classNamePrefix='select'
              options={options.map(option => ({
                value: option.position,
                label: option.word,
                color: 'red'
              }))}
              placeholder={''}
              theme={selectThemeColors}
              styles={{
                display: 'inline-block',
                marginLeft: 5,
                marginRight: 5
              }}
              maxMenuHeight={190}
              //defaultValue={exerciseTypeOptions[0]}
              onChange={() => {
                
              }}
            />
          </div>
          <UncontrolledTooltip placement='top' target={randKey}>
            {
              sentence.words[counter].words && sentence.words[counter].words.find(w => w.isCurrect) ? 
              sentence.words[counter].words.find(w => w.isCurrect).word : ''
            }
          </UncontrolledTooltip>

        </Fragment>
      );
    })

    return (parts)
  }

  const renderSortIntoColumns = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <Fragment>
        {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
          <span className='d-block text-start'>
            <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
          </span>
        )}
        <span className='d-block text-end mb-1'>
          {exerciseNativeIndex !== 0 && (
            <ArrowUp size={16} onClick={() => handeUpExercise(
              store.selectedLesson.lesson.courseId,
              store.selectedLesson.lesson.id,
              store.selectedSection,
              exercise.id
            )} />
          )}

          {exerciseNativeIndex !== (exerciseNativeArrayLength) - 1 && (
            <ArrowDown size={16} onClick={() => handeDownExercise(
              store.selectedLesson.lesson.courseId,
              store.selectedLesson.lesson.id,
              store.selectedSection,
              exercise.id
            )} />
          )}
          {/* <Clipboard size={16} onClick={() => {
                              setSelectedExercise(exercise.id)
                            }} /> */}

                            <Edit2 size={16} onClick={() => dispatch(editExercise(exercise))} />
          <X size={16} onClick={() => handleDeleteLessonExerciseClick(
            store.selectedLesson.lesson.courseId,
            store.selectedLesson.lesson.id,
            store.selectedSection,
            exercise.id
          )} />
        </span>
        <Row className={'mt-3'}>
        {
          exercise.data.sort_into_columns.propositions.map((proposition) => {
            return (
              <Col md='6' xl='4'>
                <Card className='bg-transparent border-secondary shadow-none'>
                  <CardBody>
                    <CardTitle tag='h4'>
                      {proposition.name}
                    </CardTitle>
                    <ListGroup flush>
                      {
                        proposition.text.split('/').map((word) => {
                          return <ListGroupItem>{word}</ListGroupItem>
                        })
                      }
                    </ListGroup>
                  </CardBody>
                </Card>
              </Col>
            )
          })
        }
      </Row>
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
                  { store
                    .selectedLesson
                    .lesson
                    .sections.find(section => section.id === store.selectedSection) && 

                    store
                    .selectedLesson
                    .lesson
                    .sections.find(section => section.id === store.selectedSection)
                    .exercises &&
                    
                    store
                    .selectedLesson
                    .lesson
                    .sections.find(section => section.id === store.selectedSection)
                    .exercises
                    .slice()
                    .sort((a, b) => {
                      return parseInt(a.position) - parseInt(b.position);
                    })
                    .map((exercise, exerciseNativeIndex, exerciseNativeArray) => {
                    if (exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '') {
                      exerciseIndex++;
                    }
                    
                    if (exercise.type === 'image') {
                      return (
                        <Fragment>
                          <Row>
                          {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                            <span className='d-block text-start'>
                              <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                            </span>
                          )}
                          <span className='d-block text-end mb-1'>
                            {exerciseNativeIndex !== 0 && (
                              <ArrowUp size={16} onClick={() => handeUpExercise(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                store.selectedSection,
                                exercise.id
                              )} />
                            )}

                            {exerciseNativeIndex !== (exerciseNativeArray.length) - 1 && (
                              <ArrowDown size={16} onClick={() => handeDownExercise(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                store.selectedSection,
                                exercise.id
                              )} />
                            )}
                            {/* <Clipboard size={16} onClick={() => {
                              setSelectedExercise(exercise.id)
                            }} /> */}

                            <Edit2 size={16} onClick={() => dispatch(editExercise(exercise))} />
                            <X size={16} onClick={() => handleDeleteLessonExerciseClick(
                              store.selectedLesson.lesson.courseId,
                              store.selectedLesson.lesson.id,
                              store.selectedSection,
                              exercise.id
                            )} />
                          </span>
                          </Row>
                          
                          
                          <Row>
                            <img src={ exercise.data.image.url } />
                            
                            <div className='divider'>
                              <div className='divider-text'>
                              <Button
                                color='primary'
                                outline
                                onClick={() => {
                                  setSelectedPosition(exerciseNativeIndex+1)
                                  dispatch(openCreateModal())
                                }}
                              >
                                <Plus size={12} />
                              </Button>
                              </div>
                            </div>
                          </Row>
                        </Fragment>
                        
                      )
                    }

                    if (exercise.type === 'gif') {
                      return (
                        <Fragment>
                          {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                            <span className='d-block text-start'>
                              <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                            </span>
                          )}
                          <span className='d-block text-end mb-1'>
                            {exerciseNativeIndex !== 0 && (
                              <ArrowUp size={16} onClick={() => handeUpExercise(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                store.selectedSection,
                                exercise.id
                              )} />
                            )}

                            {exerciseNativeIndex !== (exerciseNativeArray.length) - 1 && (
                              <ArrowDown size={16} onClick={() => handeDownExercise(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                store.selectedSection,
                                exercise.id
                              )} />
                            )}
                            {/* <Clipboard size={16} onClick={() => {
                              setSelectedExercise(exercise.id)
                            }} /> */}

                            <Edit2 size={16} onClick={() => dispatch(editExercise(exercise))} />
                            <X size={16} onClick={() => handleDeleteLessonExerciseClick(
                              store.selectedLesson.lesson.courseId,
                              store.selectedLesson.lesson.id,
                              store.selectedSection,
                              exercise.id
                            )} />
                          </span>
                          <Row>
                            <img src={ exercise.data.gif.url } />

                            <div className='divider'>
                              <div className='divider-text'>
                              <Button
                                color='primary'
                                outline
                                onClick={() => {
                                  setSelectedPosition(exerciseNativeIndex+1)
                                  dispatch(openCreateModal())
                                }}
                              >
                                <Plus size={12} />
                              </Button>
                              </div>
                            </div>
                          </Row>
                        </Fragment>
                      )
                    }

                    if (exercise.type === 'video') {
                      return (
                        <Fragment>
                          {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                            <span className='d-block text-start'>
                              <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                            </span>
                          )}
                         <span className='d-block text-end mb-1'>
                            {exerciseNativeIndex !== 0 && (
                              <ArrowUp size={16} onClick={() => handeUpExercise(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                store.selectedSection,
                                exercise.id
                              )} />
                            )}

                            {exerciseNativeIndex !== (exerciseNativeArray.length) - 1 && (
                              <ArrowDown size={16} onClick={() => handeDownExercise(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                store.selectedSection,
                                exercise.id
                              )} />
                            )}
                            {/* <Clipboard size={16} onClick={() => {
                              setSelectedExercise(exercise.id)
                            }} /> */}

                            <Edit2 size={16} onClick={() => dispatch(editExercise(exercise))} />
                            <X size={16} onClick={() => handleDeleteLessonExerciseClick(
                              store.selectedLesson.lesson.courseId,
                              store.selectedLesson.lesson.id,
                              store.selectedSection,
                              exercise.id
                            )} />
                          </span>
                          <Row>
                            {exercise.data.video.url.includes('https://drive.google.com/') ? (
                              <iframe src={exercise.data.video.url} width={'100%'} height="480"></iframe>
                            ) : (
                              <ReactPlayer  controls={true} url={exercise.data.video.url} width={'100%'} />
                            )}
                            
                            <div className='divider'>
                              <div className='divider-text'>
                              <Button
                                color='primary'
                                outline
                                onClick={() => {
                                  setSelectedPosition(exerciseNativeIndex+1)
                                  dispatch(openCreateModal())
                                }}
                              >
                                <Plus size={12} />
                              </Button>
                              </div>
                            </div>
                          </Row>
                        </Fragment>
                      )
                    }

                    if (exercise.type === 'wordwall_integration') {
                      return (
                        <Fragment>
                          {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                            <span className='d-block text-start'>
                              <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                            </span>
                          )}
                         <span className='d-block text-end mb-1'>
                            {exerciseNativeIndex !== 0 && (
                              <ArrowUp size={16} onClick={() => handeUpExercise(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                store.selectedSection,
                                exercise.id
                              )} />
                            )}

                            {exerciseNativeIndex !== (exerciseNativeArray.length) - 1 && (
                              <ArrowDown size={16} onClick={() => handeDownExercise(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                store.selectedSection,
                                exercise.id
                              )} />
                            )}
                            {/* <Clipboard size={16} onClick={() => {
                              setSelectedExercise(exercise.id)
                            }} /> */}

                            <Edit2 size={16} onClick={() => dispatch(editExercise(exercise))} />
                            <X size={16} onClick={() => handleDeleteLessonExerciseClick(
                              store.selectedLesson.lesson.courseId,
                              store.selectedLesson.lesson.id,
                              store.selectedSection,
                              exercise.id
                            )} />
                          </span>
                          <Row>
                            <iframe src={exercise.data.wordwall_integration.url} width={'100%'} height="480" frameBorder="0" allowfullscreen></iframe>
                            
                            <div className='divider'>
                              <div className='divider-text'>
                              <Button
                                color='primary'
                                outline
                                onClick={() => {
                                  setSelectedPosition(exerciseNativeIndex+1)
                                  dispatch(openCreateModal())
                                }}
                              >
                                <Plus size={12} />
                              </Button>
                              </div>
                            </div>
                          </Row>
                        </Fragment>
                      )
                    }

                    if (exercise.type === 'quizlet_integration') {
                      return (
                        <Fragment>
                          {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                            <span className='d-block text-start'>
                              <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                            </span>
                          )}
                         <span className='d-block text-end mb-1'>
                            {exerciseNativeIndex !== 0 && (
                              <ArrowUp size={16} onClick={() => handeUpExercise(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                store.selectedSection,
                                exercise.id
                              )} />
                            )}

                            {exerciseNativeIndex !== (exerciseNativeArray.length) - 1 && (
                              <ArrowDown size={16} onClick={() => handeDownExercise(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                store.selectedSection,
                                exercise.id
                              )} />
                            )}
                            {/* <Clipboard size={16} onClick={() => {
                              setSelectedExercise(exercise.id)
                            }} /> */}

                            <Edit2 size={16} onClick={() => dispatch(editExercise(exercise))} />
                            <X size={16} onClick={() => handleDeleteLessonExerciseClick(
                              store.selectedLesson.lesson.courseId,
                              store.selectedLesson.lesson.id,
                              store.selectedSection,
                              exercise.id
                            )} />
                          </span>
                          <Row>
                            <iframe src={exercise.data.quizlet_integration.url} width={'100%'} height="500" frameBorder="0" allowfullscreen></iframe>
                            
                            <div className='divider'>
                              <div className='divider-text'>
                              <Button
                                color='primary'
                                outline
                                onClick={() => {
                                  setSelectedPosition(exerciseNativeIndex+1)
                                  dispatch(openCreateModal())
                                }}
                              >
                                <Plus size={12} />
                              </Button>
                              </div>
                            </div>
                          </Row>
                        </Fragment>
                      )
                    }

                    if (exercise.type === 'learningapps_integration') {
                      return (
                        <Fragment>
                          {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                            <span className='d-block text-start'>
                              <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                            </span>
                          )}
                         <span className='d-block text-end mb-1'>
                            {exerciseNativeIndex !== 0 && (
                              <ArrowUp size={16} onClick={() => handeUpExercise(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                store.selectedSection,
                                exercise.id
                              )} />
                            )}

                            {exerciseNativeIndex !== (exerciseNativeArray.length) - 1 && (
                              <ArrowDown size={16} onClick={() => handeDownExercise(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                store.selectedSection,
                                exercise.id
                              )} />
                            )}
                            {/* <Clipboard size={16} onClick={() => {
                              setSelectedExercise(exercise.id)
                            }} /> */}

                            <Edit2 size={16} onClick={() => dispatch(editExercise(exercise))} />
                            <X size={16} onClick={() => handleDeleteLessonExerciseClick(
                              store.selectedLesson.lesson.courseId,
                              store.selectedLesson.lesson.id,
                              store.selectedSection,
                              exercise.id
                            )} />
                          </span>
                          <Row>
                            <iframe src={exercise.data.learningapps_integration.url} style={{border:'0px', width:'100%', height:'500px'}} allowfullscreen="true" webkitallowfullscreen="true" mozallowfullscreen="true"></iframe>
                            
                            <div className='divider'>
                              <div className='divider-text'>
                              <Button
                                color='primary'
                                outline
                                onClick={() => {
                                  setSelectedPosition(exerciseNativeIndex+1)
                                  dispatch(openCreateModal())
                                }}
                              >
                                <Plus size={12} />
                              </Button>
                              </div>
                            </div>
                          </Row>
                        </Fragment>
                      )
                    }

                    if (exercise.type === 'miro_integration') {
                      return (
                        <Fragment>
                          {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                            <span className='d-block text-start'>
                              <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                            </span>
                          )}
                         <span className='d-block text-end mb-1'>
                            {exerciseNativeIndex !== 0 && (
                              <ArrowUp size={16} onClick={() => handeUpExercise(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                store.selectedSection,
                                exercise.id
                              )} />
                            )}

                            {exerciseNativeIndex !== (exerciseNativeArray.length) - 1 && (
                              <ArrowDown size={16} onClick={() => handeDownExercise(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                store.selectedSection,
                                exercise.id
                              )} />
                            )}
                            {/* <Clipboard size={16} onClick={() => {
                              setSelectedExercise(exercise.id)
                            }} /> */}

                            <Edit2 size={16} onClick={() => dispatch(editExercise(exercise))} />
                            <X size={16} onClick={() => handleDeleteLessonExerciseClick(
                              store.selectedLesson.lesson.courseId,
                              store.selectedLesson.lesson.id,
                              store.selectedSection,
                              exercise.id
                            )} />
                          </span>
                          <Row>
                            <iframe width="768" height="432" src={exercise.data.miro_integration.url} frameBorder="0" scrolling="no" allowFullScreen></iframe>
                            
                            <div className='divider'>
                              <div className='divider-text'>
                              <Button
                                color='primary'
                                outline
                                onClick={() => {
                                  setSelectedPosition(exerciseNativeIndex+1)
                                  dispatch(openCreateModal())
                                }}
                              >
                                <Plus size={12} />
                              </Button>
                              </div>
                            </div>
                          </Row>
                        </Fragment>
                      )
                    }

                    if (exercise.type === 'audio') {
                      return (
                        <Fragment>
                          {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                            <span className='d-block text-start'>
                              <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                            </span>
                          )}
                          <span className='d-block text-end mb-1'>
                            {exerciseNativeIndex !== 0 && (
                              <ArrowUp size={16} onClick={() => handeUpExercise(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                store.selectedSection,
                                exercise.id
                              )} />
                            )}

                            {exerciseNativeIndex !== (exerciseNativeArray.length) - 1 && (
                              <ArrowDown size={16} onClick={() => handeDownExercise(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                store.selectedSection,
                                exercise.id
                              )} />
                            )}
                            {/* <Clipboard size={16} onClick={() => {
                              setSelectedExercise(exercise.id)
                            }} /> */}

                            <Edit2 size={16} onClick={() => dispatch(editExercise(exercise))} />
                            <X size={16} onClick={() => handleDeleteLessonExerciseClick(
                              store.selectedLesson.lesson.courseId,
                              store.selectedLesson.lesson.id,
                              store.selectedSection,
                              exercise.id
                            )} />
                          </span>
                          <Row>
                          {/* <AudioPlayer
                            src={exercise.data.audio.url}
                            autoPlay={false}
                            autoPlayAfterSrcChange={false}
                            //onPlay={e => console.log("onPlay")}
                            // other props here
                          /> */}

                          <ReactPlayer
                            url={exercise.data.audio.url} 
                            controls={true} 
                            muted={false}
                            config={{
                              file: {
                                //forceSafariHLS: true,
                                forceAudio: true,
                                attributes: { controlsList: 'nodownload' }
                              }
                            }}
                            height={50} 
                            width={'100%'}
                            style={{
                              marginBottom: '15px'
                            }}
                            onError={e => console.log('onError', e)}
                          />

                          {
                            exercise.data.audio.script && exercise.data.audio.script.trim() !== '' && exercise.data.audio.script.trim() !== '<p></p>' && (
                              <div className='d-flex p-1 border'>
                                <span>
                                  {exercise.data.audio.script && parse(exercise.data.audio.script)}
                                </span>
                              </div>
                            )
                          }

                          <div className='divider'>
                            <div className='divider-text'>
                            <Button
                                color='primary'
                                outline
                                onClick={() => {
                                  setSelectedPosition(exerciseNativeIndex+1)
                                  dispatch(openCreateModal())
                                }}
                              >
                                <Plus size={12} />
                              </Button>
                            </div>
                          </div>
                        </Row>
                        </Fragment>
                        
                      )
                    }

                    if (exercise.type === 'external_link') {
                      return (
                        <Fragment>
                          {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                            <span className='d-block text-start'>
                              <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                            </span>
                          )}
                          <span className='d-block text-end mb-1'>
                            {exerciseNativeIndex !== 0 && (
                              <ArrowUp size={16} onClick={() => handeUpExercise(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                store.selectedSection,
                                exercise.id
                              )} />
                            )}

                            {exerciseNativeIndex !== (exerciseNativeArray.length) - 1 && (
                              <ArrowDown size={16} onClick={() => handeDownExercise(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                store.selectedSection,
                                exercise.id
                              )} />
                            )}
                            {/* <Clipboard size={16} onClick={() => {
                              setSelectedExercise(exercise.id)
                            }} /> */}

                            <Edit2 size={16} onClick={() => dispatch(editExercise(exercise))} />
                            <X size={16} onClick={() => handleDeleteLessonExerciseClick(
                              store.selectedLesson.lesson.courseId,
                              store.selectedLesson.lesson.id,
                              store.selectedSection,
                              exercise.id
                            )} />
                          </span>
                          <Row>
                            <Button color='primary' outline href={exercise.data.external_link.url} target="_blank">
                              Перейти за посиланням
                            </Button>

                            <div className='divider'>
                              <div className='divider-text'>
                              <Button
                                color='primary'
                                outline
                                onClick={() => {
                                  setSelectedPosition(exerciseNativeIndex+1)
                                  dispatch(openCreateModal())
                                }}
                              >
                                <Plus size={12} />
                              </Button>
                              </div>
                            </div>
                          </Row>
                        </Fragment>
                        
                      )
                    }

                    if (exercise.type === 'notify') {
                      return (
                        <Fragment>
                          {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                            <span className='d-block text-start'>
                              <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                            </span>
                          )}
                          <span className='d-block text-end mb-1'>
                            {exerciseNativeIndex !== 0 && (
                              <ArrowUp size={16} onClick={() => handeUpExercise(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                store.selectedSection,
                                exercise.id
                              )} />
                            )}

                            {exerciseNativeIndex !== (exerciseNativeArray.length) - 1 && (
                              <ArrowDown size={16} onClick={() => handeDownExercise(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                store.selectedSection,
                                exercise.id
                              )} />
                            )}
                            {/* <Clipboard size={16} onClick={() => {
                              setSelectedExercise(exercise.id)
                            }} /> */}

                            <Edit2 size={16} onClick={() => dispatch(editExercise(exercise))} />

                            <X size={16} onClick={() => handleDeleteLessonExerciseClick(
                              store.selectedLesson.lesson.courseId,
                              store.selectedLesson.lesson.id,
                              store.selectedSection,
                              exercise.id
                            )} />
                          </span>
                          <Row>
                            <Alert color={exercise.data.notify.color}>
                              <div className='alert-body'>
                                {parse(exercise.data.notify.text)}
                              </div>
                              
                            </Alert>

                            <div className='divider'>
                              <div className='divider-text'>
                              <Button
                                color='primary'
                                outline
                                onClick={() => {
                                  setSelectedPosition(exerciseNativeIndex+1)
                                  dispatch(openCreateModal())
                                }}
                              >
                                <Plus size={12} />
                              </Button>
                              </div>
                            </div>
                          </Row>
                        </Fragment>
                      )
                    }

                    if (exercise.type === 'article') {
                      if (exercise.data.article.type === 'article') {
                        return (
                          <Fragment>
                            {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                              <span className='d-block text-start'>
                                <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                              </span>
                            )}
                            <span className='d-block text-end mb-1'>
                              {exerciseNativeIndex !== 0 && (
                                <ArrowUp size={16} onClick={() => handeUpExercise(
                                  store.selectedLesson.lesson.courseId,
                                  store.selectedLesson.lesson.id,
                                  store.selectedSection,
                                  exercise.id
                                )} />
                              )}

                              {exerciseNativeIndex !== (exerciseNativeArray.length) - 1 && (
                                <ArrowDown size={16} onClick={() => handeDownExercise(
                                  store.selectedLesson.lesson.courseId,
                                  store.selectedLesson.lesson.id,
                                  store.selectedSection,
                                  exercise.id
                                )} />
                              )}
                              {/* <Clipboard size={16} onClick={() => {
                              setSelectedExercise(exercise.id)
                            }} /> */}

                            <Edit2 size={16} onClick={() => dispatch(editExercise(exercise))} />
                              <X size={16} onClick={() => handleDeleteLessonExerciseClick(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                store.selectedSection,
                                exercise.id
                              )} />
                            </span>
                            <Row>
                              { exercise.data.article.image && <img className='pb-2' src={ exercise.data.article.image.url } /> }
                              <Col xs={12}>
                                  <h4>{ parse(exercise.data.article.heading) }</h4>
                                </Col>
                                <Col xs={12}>
                                  {parse(exercise.data.article.text)}
                                </Col>
                              <div className='divider'>
                                <div className='divider-text'>
                                <Button
                                color='primary'
                                outline
                                onClick={() => {
                                  setSelectedPosition(exerciseNativeIndex+1)
                                  dispatch(openCreateModal())
                                }}
                              >
                                <Plus size={12} />
                              </Button>
                                </div>
                              </div>
                            </Row>
                          </Fragment>
                          
                        )
                      }

                      if (exercise.data.article.type === 'plain_text') {
                        return (
                          <Fragment>
                            {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                              <span className='d-block text-start'>
                                <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                              </span>
                            )}
                            <span className='d-block text-end mb-1'>
                              {exerciseNativeIndex !== 0 && (
                                <ArrowUp size={16} onClick={() => handeUpExercise(
                                  store.selectedLesson.lesson.courseId,
                                  store.selectedLesson.lesson.id,
                                  store.selectedSection,
                                  exercise.id
                                )} />
                              )}

                              {exerciseNativeIndex !== (exerciseNativeArray.length) - 1 && (
                                <ArrowDown size={16} onClick={() => handeDownExercise(
                                  store.selectedLesson.lesson.courseId,
                                  store.selectedLesson.lesson.id,
                                  store.selectedSection,
                                  exercise.id
                                )} />
                              )}
                              {/* <Clipboard size={16} onClick={() => {
                              setSelectedExercise(exercise.id)
                            }} /> */}

                            <Edit2 size={16} onClick={() => dispatch(editExercise(exercise))} />
                              <X size={16} onClick={() => handleDeleteLessonExerciseClick(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                store.selectedSection,
                                exercise.id
                              )} />
                            </span>
                            <Row>
                              <Col xs={12}>
                                  <h4>{ parse(exercise.data.article.heading) }</h4>
                                </Col>
                                <Col xs={12}>
                                  {parse(exercise.data.article.text)}
                                </Col>
                              <div className='divider'>
                                <div className='divider-text'>
                                <Button
                                color='primary'
                                outline
                                onClick={() => {
                                  setSelectedPosition(exerciseNativeIndex+1)
                                  dispatch(openCreateModal())
                                }}
                              >
                                <Plus size={12} />
                              </Button>
                                </div>
                              </div>
                            </Row>
                          </Fragment>
                        )
                      }

                      if (exercise.data.article.type === 'custom_text') {
                        return (
                          <Fragment>
                            {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                              <span className='d-block text-start'>
                                <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                              </span>
                            )}
                            <span className='d-block text-end mb-1'>
                              {exerciseNativeIndex !== 0 && (
                                <ArrowUp size={16} onClick={() => handeUpExercise(
                                  store.selectedLesson.lesson.courseId,
                                  store.selectedLesson.lesson.id,
                                  store.selectedSection,
                                  exercise.id
                                )} />
                              )}

                              {exerciseNativeIndex !== (exerciseNativeArray.length) - 1 && (
                                <ArrowDown size={16} onClick={() => handeDownExercise(
                                  store.selectedLesson.lesson.courseId,
                                  store.selectedLesson.lesson.id,
                                  store.selectedSection,
                                  exercise.id
                                )} />
                              )}
                              {/* <Clipboard size={16} onClick={() => {
                              setSelectedExercise(exercise.id)
                            }} /> */}

                            <Edit2 size={16} onClick={() => dispatch(editExercise(exercise))} />

                              <X size={16} onClick={() => handleDeleteLessonExerciseClick(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                store.selectedSection,
                                exercise.id
                              )} />
                            </span>
                            <Row>
                              { exercise.data.article.image && <img className='pb-2' src={ exercise.data.article.image.url } /> }
                              <Col xs={12}>
                                  <h4>{ parse(exercise.data.article.heading) }</h4>
                              </Col>
                              <Col xs={12}>
                              <Label className='form-label' for='articleText'>
                                Напишіть текст:
                              </Label>
                              <Input type='textarea' id='articleText' rows='5' placeholder='Введіть текст статті'/>
                            </Col>
                              <div className='divider'>
                                <div className='divider-text'>
                                <Button
                                color='primary'
                                outline
                                onClick={() => {
                                  setSelectedPosition(exerciseNativeIndex+1)
                                  dispatch(openCreateModal())
                                }}
                              >
                                <Plus size={12} />
                              </Button>
                                </div>
                              </div>
                            </Row>
                          </Fragment>
                        )
                      }
                    }

                    if (exercise.type === 'pdf') {
                      return (
                        <Fragment>
                          {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                              <span className='d-block text-start'>
                                <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                              </span>
                            )}
                          <span className='d-block text-end mb-1'>
                            {exerciseNativeIndex !== 0 && (
                              <ArrowUp size={16} onClick={() => handeUpExercise(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                store.selectedSection,
                                exercise.id
                              )} />
                            )}

                            {exerciseNativeIndex !== (exerciseNativeArray.length) - 1 && (
                              <ArrowDown size={16} onClick={() => handeDownExercise(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                store.selectedSection,
                                exercise.id
                              )} />
                            )}
                            {/* <Clipboard size={16} onClick={() => {
                              setSelectedExercise(exercise.id)
                            }} /> */}

                            <Edit2 size={16} onClick={() => dispatch(editExercise(exercise))} />

                            <X size={16} onClick={() => handleDeleteLessonExerciseClick(
                              store.selectedLesson.lesson.courseId,
                              store.selectedLesson.lesson.id,
                              store.selectedSection,
                              exercise.id
                            )} />
                          </span>
                          <Row>
                            <iframe src={exercise.data.pdf.url} width="640" height="640" allow="autoplay"></iframe>

                            <div className='divider'>
                              <div className='divider-text'>
                              <Button
                                color='primary'
                                outline
                                onClick={() => {
                                  setSelectedPosition(exerciseNativeIndex+1)
                                  dispatch(openCreateModal())
                                }}
                              >
                                <Plus size={12} />
                              </Button>
                              </div>
                            </div>
                          </Row>
                        </Fragment>
                      )
                    }

                    if (exercise.type === 'fill_in_gaps_from_box') {
                      return renderFillInGapsFromBox(exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArray.length)
                    }

                    if (exercise.type === 'fill_in_gaps') {
                     return renderFillInGaps(exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArray.length)
                    }

                    if (exercise.type === 'choose_correct_option') {
                      return renderChooseCorrectOption(exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArray.length)
                    }

                    if (exercise.type === 'match_the_words') {
                      return renderMatchTheWords(exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArray.length)
                    }

                    if (exercise.type === 'sort_into_columns') {
                      return renderSortIntoColumns(exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArray.length)
                    }

                    if (exercise.type === 'true_false') {
                      return renderTrueFalse(exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArray.length)
                    }

                    if (exercise.type === 'test') {
                      return renderTest(exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArray.length)
                    }

                    if (exercise.type === 'word_order') {
                      const propositions = exercise.data.word_order.propositions.map((proposition) => {
                        return {
                          ...proposition,
                          wordsRandom: Object.values(proposition.words).sort(() => Math.random() - 0.5)
                        }
                      })

                      return (
                        <Fragment>
                          {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                              <span className='d-block text-start'>
                                <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                              </span>
                            )}
                          <span className='d-block text-end mb-1'>
                            {exerciseNativeIndex !== 0 && (
                              <ArrowUp size={16} onClick={() => handeUpExercise(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                store.selectedSection,
                                exercise.id
                              )} />
                            )}

                            {exerciseNativeIndex !== (exerciseNativeArray.length) - 1 && (
                              <ArrowDown size={16} onClick={() => handeDownExercise(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                store.selectedSection,
                                exercise.id
                              )} />
                            )}
                            {/* <Clipboard size={16} onClick={() => {
                              setSelectedExercise(exercise.id)
                            }} /> */}

                            <Edit2 size={16} onClick={() => dispatch(editExercise(exercise))} />

                            <X size={16} onClick={() => handleDeleteLessonExerciseClick(
                              store.selectedLesson.lesson.courseId,
                              store.selectedLesson.lesson.id,
                              store.selectedSection,
                              exercise.id
                            )} />
                          </span>

                          {
                            propositions.map((proposition) => {

                              return (
                                <Row style={{ marginTop: 50 }}>
                                  
                                    {
                                      proposition.wordsRandom.map((wordsRandom) => {
                                        return (
                                          <div style={{ maxWidth: '150px', display: 'inline-block', marginTop: 5}}>
                                            <Select
                                              id='type'
                                              menuPlacement='auto'
                                              isClearable={false}
                                              className='react-select'
                                              classNamePrefix='select'
                                              options={proposition.wordsRandom.map(option => ({
                                                value: option,
                                                label: option
                                              }))}
                                              placeholder={''}
                                              theme={selectThemeColors}
                                              //defaultValue={exerciseTypeOptions[0]}
                                              onChange={() => {
                                                
                                              }}
                                            />
                                          </div>
                                        )
                                      })
                                    }
                                  
                                </Row>
                              );

                            })
                          }
                          
                            
                            <Button outline color='primary' className='mt-1'>
                              Перевірити
                            </Button>

                            <div className='divider'>
                              <div className='divider-text'>
                              <Button
                                color='primary'
                                outline
                                onClick={() => {
                                  setSelectedPosition(exerciseNativeIndex+1)
                                  dispatch(openCreateModal())
                                }}
                              >
                                <Plus size={12} />
                              </Button>
                              </div>
                            </div>
                          
                        </Fragment>
                      )
                    }

                    if (exercise.type === 'voice_recording') {

                      return (
                        <Fragment>
                          {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                              <span className='d-block text-start'>
                                <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                              </span>
                            )}
                          <span className='d-block text-end mb-1'>
                            {exerciseNativeIndex !== 0 && (
                              <ArrowUp size={16} onClick={() => handeUpExercise(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                store.selectedSection,
                                exercise.id
                              )} />
                            )}

                            {exerciseNativeIndex !== (exerciseNativeArray.length) - 1 && (
                              <ArrowDown size={16} onClick={() => handeDownExercise(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                store.selectedSection,
                                exercise.id
                              )} />
                            )}

                            {/* <Clipboard size={16} onClick={() => {
                              setSelectedExercise(exercise.id)
                            }} /> */}

                            <Edit2 size={16} onClick={() => dispatch(editExercise(exercise))} />

                            <X size={16} onClick={() => handleDeleteLessonExerciseClick(
                              store.selectedLesson.lesson.courseId,
                              store.selectedLesson.lesson.id,
                              store.selectedSection,
                              exercise.id
                            )} />
                          </span>
                          
                            <Row>
                              {parse(exercise.data.voice_recording.text)}
                            </Row>
                            <Button.Ripple outline color='danger' className='mt-1'>
                              <Mic size={16} />
                              <span className='align-middle ms-25'>Почати запис</span>
                            </Button.Ripple>

                            <div className='divider'>
                              <div className='divider-text'>
                              <Button
                                color='primary'
                                outline
                                onClick={() => {
                                  setSelectedPosition(exerciseNativeIndex+1)
                                  dispatch(openCreateModal())
                                }}
                              >
                                <Plus size={12} />
                              </Button>
                              </div>
                            </div>
                          
                        </Fragment>
                      )
                    }
                  })}

                  
                  {store.selectedLesson.lesson.sections.find(section => section.id === store.selectedSection) && store.selectedLesson.lesson.sections.find(section => section.id === store.selectedSection).exercises.length === 0 && (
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
                  )}

                  
                </CardBody>
              </Card>
            </Fragment>
          </Col>
          <Col xl={4} md={4} sm={12}>
          <Fragment>
            <Card className='invoice-action-wrapper'>
              <CardBody>
                
                <ListGroup block className='mb-75'>
                  
                  {store.selectedLesson.lesson.sections.map((section, i) => (
                    <ListGroupItem className='d-flex justify-content-between align-items-center'>
                      <span onClick={() => { dispatch(setActiveCourseLessonSection(section.id)) }}>
                        {store.selectedSection === section.id ? <b>{section.name}</b> : section.name }
                      </span>

                    <span>
                      {
                        store.selectedLesson.lesson.sections.length > 1 && parseInt(section.position) !== 0 && (
                          <ArrowUp size={16} onClick={() => handeUpSection(
                            store.selectedLesson.lesson.courseId,
                            store.selectedLesson.lesson.id,
                            section.id
                          )} style={{ marginRight: 5 }}/>
                        )
                      }

                      {
                        store.selectedLesson.lesson.sections.length > 1 && parseInt(section.position) !== store.selectedLesson.lesson.sections.length - 1 && (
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
                      
                    </ListGroupItem>
                  ))}

                  <Button color='primary' block className='mt-75' onClick={() => setShowCreateSectionModal(true)}>
                  Додати розділ
                </Button>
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
