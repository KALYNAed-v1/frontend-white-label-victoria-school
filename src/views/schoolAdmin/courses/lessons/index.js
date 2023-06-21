// ** React Imports
import { Fragment, useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'

// ** Store & Actions
import { useSelector, useDispatch } from 'react-redux'
import { Search, Inbox, Camera, ArrowLeft, X, Plus, Eye, Edit, Mic } from 'react-feather'

import Swal from 'sweetalert2'
import Select from 'react-select'
import withReactContent from 'sweetalert2-react-content'
import ReactPlayer from 'react-player'
import AudioPlayer from 'react-h5-audio-player'

import { selectThemeColors } from '@utils'

// ** Reactstrap Imports
import { Row, Col, Alert, Button, Card, CardBody, Input, ListGroup, ListGroupItem, Badge, Label } from 'reactstrap'
import { deleteLessonExercise, deleteLessonSection, getCourseLesson, setActiveCourseLessonSection } from './store'

import '@styles/react/libs/flatpickr/flatpickr.scss'
import 'react-h5-audio-player/lib/styles.css'
import '@styles/base/pages/app-invoice.scss'
import '@styles/react/libs/react-select/_react-select.scss'
import AddLessonSectionModal from './AddLessonSectionModal'
import AddLessonExerciseModal from './AddLessonExerciseModal'

const MySwal = withReactContent(Swal)

const CourseLessonView = () => {
  const [showCreateSectionModal, setShowCreateSectionModal] = useState(false)
  const [showCreateExerciseModal, setShowCreateExerciseModal] = useState(false)

  // ** Store Vars
  const store = useSelector(state => state.schoolAdminCoursesLessonDetail)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  // ** Hooks
  const { courseId, id } = useParams()

  // ** Get suer on mount
  useEffect(() => {
    dispatch(getCourseLesson({
      courseId,
      lessonId: id
    }))
  }, [dispatch])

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
                  {store.selectedLesson.lesson.sections.find(section => section.id === store.selectedSection).exercises.map(exercise => {
                    if (exercise.type === 'image') {
                      return (
                        <Fragment>
                          <Row>
                          {exercise.name && exercise.name !== '' && (
                            <span className='d-block text-start'>
                              <h4>{exercise.name}</h4>
                            </span>
                          )}
                          <span className='d-block text-end mb-1'>
                            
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
                              <Button color='primary' outline onClick={() => setShowCreateExerciseModal(true) }>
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
                          {exercise.name && exercise.name !== '' && (
                            <span className='d-block text-start'>
                              <h4>{exercise.name}</h4>
                            </span>
                          )}
                          <span className='d-block text-end mb-1'>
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
                              <Button color='primary' outline onClick={() => setShowCreateExerciseModal(true) }>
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
                          {exercise.name && exercise.name !== '' && (
                            <span className='d-block text-start'>
                              <h4>{exercise.name}</h4>
                            </span>
                          )}
                         <span className='d-block text-end mb-1'>
                            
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
                              <ReactPlayer url={exercise.data.video.url} width={'100%'} />
                            )}
                            
                            <div className='divider'>
                              <div className='divider-text'>
                              <Button color='primary' outline onClick={() => setShowCreateExerciseModal(true) }>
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
                          {exercise.name && exercise.name !== '' && (
                            <span className='d-block text-start'>
                              <h4>{exercise.name}</h4>
                            </span>
                          )}
                         <span className='d-block text-end mb-1'>
                            
                            <X size={16} onClick={() => handleDeleteLessonExerciseClick(
                              store.selectedLesson.lesson.courseId,
                              store.selectedLesson.lesson.id,
                              store.selectedSection,
                              exercise.id
                            )} />
                          </span>
                          <Row>
                            <iframe src={exercise.data.wordwall_integration.url} width={'100%'} height="480" frameborder="0" allowfullscreen></iframe>
                            
                            <div className='divider'>
                              <div className='divider-text'>
                              <Button color='primary' outline onClick={() => setShowCreateExerciseModal(true) }>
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
                          {exercise.name && exercise.name !== '' && (
                            <span className='d-block text-start'>
                              <h4>{exercise.name}</h4>
                            </span>
                          )}
                         <span className='d-block text-end mb-1'>
                            
                            <X size={16} onClick={() => handleDeleteLessonExerciseClick(
                              store.selectedLesson.lesson.courseId,
                              store.selectedLesson.lesson.id,
                              store.selectedSection,
                              exercise.id
                            )} />
                          </span>
                          <Row>
                            <iframe src={exercise.data.quizlet_integration.url} width={'100%'} height="500" frameborder="0" allowfullscreen></iframe>
                            
                            <div className='divider'>
                              <div className='divider-text'>
                              <Button color='primary' outline onClick={() => setShowCreateExerciseModal(true) }>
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
                          {exercise.name && exercise.name !== '' && (
                            <span className='d-block text-start'>
                              <h4>{exercise.name}</h4>
                            </span>
                          )}
                          <span className='d-block text-end mb-1'>
                            
                            <X size={16} onClick={() => handleDeleteLessonExerciseClick(
                              store.selectedLesson.lesson.courseId,
                              store.selectedLesson.lesson.id,
                              store.selectedSection,
                              exercise.id
                            )} />
                          </span>
                          <Row>
                          <AudioPlayer
                            src={exercise.data.audio.url}
                            autoPlay={false}
                            autoPlayAfterSrcChange={false}
                            //onPlay={e => console.log("onPlay")}
                            // other props here
                          />

                          <div className='d-flex p-1 border'>
                            <span>
                              {exercise.data.audio.script}
                            </span>
                          </div>
                          <div className='divider'>
                            <div className='divider-text'>
                            <Button color='primary' outline onClick={() => setShowCreateExerciseModal(true) }>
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
                          {exercise.name && exercise.name !== '' && (
                            <span className='d-block text-start'>
                              <h4>{exercise.name}</h4>
                            </span>
                          )}
                          <span className='d-block text-end mb-1'>
                            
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
                              <Button color='primary' outline onClick={() => setShowCreateExerciseModal(true) }>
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
                          {exercise.name && exercise.name !== '' && (
                            <span className='d-block text-start'>
                              <h4>{exercise.name}</h4>
                            </span>
                          )}
                          <span className='d-block text-end mb-1'>
                            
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
                                {exercise.data.notify.text}
                                {' '}
                              <Eye size={15} />
                              </div>
                              
                            </Alert>

                            <div className='divider'>
                              <div className='divider-text'>
                              <Button color='primary' outline onClick={() => setShowCreateExerciseModal(true) }>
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
                            {exercise.name && exercise.name !== '' && (
                              <span className='d-block text-start'>
                                <h4>{exercise.name}</h4>
                              </span>
                            )}
                            <span className='d-block text-end mb-1'>
                              
                              <X size={16} onClick={() => handleDeleteLessonExerciseClick(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                store.selectedSection,
                                exercise.id
                              )} />
                            </span>
                            <Row>
                              <img src={ exercise.data.article.image.url } />
                              <Col xs={12}>
                                  <h4>{ exercise.data.article.heading }</h4>
                                </Col>
                                <Col xs={12}>
                                  <span style={{ textAlign: 'left', alignContent: 'flex-start' }}>
                                  { exercise.data.article.text }
                                  </span>
                                </Col>
                              <div className='divider'>
                                <div className='divider-text'>
                                <Button color='primary' outline onClick={() => setShowCreateExerciseModal(true) }>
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
                            {exercise.name && exercise.name !== '' && (
                              <span className='d-block text-start'>
                                <h4>{exercise.name}</h4>
                              </span>
                            )}
                            <span className='d-block text-end mb-1'>
                              
                              <X size={16} onClick={() => handleDeleteLessonExerciseClick(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                store.selectedSection,
                                exercise.id
                              )} />
                            </span>
                            <Row>
                              <Col xs={12}>
                                  <h4>{ exercise.data.article.heading }</h4>
                                </Col>
                                <Col xs={12}>
                                  <span>
                                  { exercise.data.article.text }
                                  </span>
                                </Col>
                              <div className='divider'>
                                <div className='divider-text'>
                                <Button color='primary' outline onClick={() => setShowCreateExerciseModal(true) }>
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
                            {exercise.name && exercise.name !== '' && (
                              <span className='d-block text-start'>
                                <h4>{exercise.name}</h4>
                              </span>
                            )}
                            <span className='d-block text-end mb-1'>
                              
                              <X size={16} onClick={() => handleDeleteLessonExerciseClick(
                                store.selectedLesson.lesson.courseId,
                                store.selectedLesson.lesson.id,
                                store.selectedSection,
                                exercise.id
                              )} />
                            </span>
                            <Row>
                              <img src={ exercise.data.article.image.url } />
                              <Col xs={12}>
                                  <h4>{ exercise.data.article.heading }</h4>
                              </Col>
                              <Col xs={12}>
                              <Label className='form-label' for='articleText'>
                                Напишіть текст:
                              </Label>
                              <Input type='textarea' id='articleText' rows='5' placeholder='Введіть текст статті'/>
                            </Col>
                              <div className='divider'>
                                <div className='divider-text'>
                                <Button color='primary' outline onClick={() => setShowCreateExerciseModal(true) }>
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
                          {exercise.name && exercise.name !== '' && (
                            <span className='d-block text-start'>
                              <h4>{exercise.name}</h4>
                            </span>
                          )}
                          <span className='d-block text-end mb-1'>
                            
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
                              <Button color='primary' outline onClick={() => setShowCreateExerciseModal(true) }>
                                <Plus size={12} />
                              </Button>
                              </div>
                            </div>
                          </Row>
                        </Fragment>
                      )
                    }

                    if (exercise.type === 'fill_in_gaps_from_box') {
                      const parts = exercise.data.fill_in_gaps_from_box.text.split('$select').map((i) => {
                        return i.split('\n').map(function(item, key) {
                          return (
                            <span key={key}>
                              {item}
                              <br/>
                            </span>
                          )
                        })
                      })
                      const selectOptions = exercise.data.fill_in_gaps_from_box.words

                      return (
                        <Fragment>
                          {exercise.name && exercise.name !== '' && (
                            <span className='d-block text-start'>
                              <h4>{exercise.name}</h4>
                            </span>
                          )}
                          <span className='d-block text-end mb-1'>
                            
                            <X size={16} onClick={() => handleDeleteLessonExerciseClick(
                              store.selectedLesson.lesson.courseId,
                              store.selectedLesson.lesson.id,
                              store.selectedSection,
                              exercise.id
                            )} />
                          </span>
                          
                            <Row>
                          {
                            parts.map((part, i) => (
                              <Fragment>
                                {part}
                                {i !== parts.length - 1 && (
                                  <div style={{ maxWidth: '150px'}}>
                                    <Select
                                      id='type'
                                      isClearable={false}
                                      className='react-select'
                                      classNamePrefix='select'
                                      options={selectOptions.map(option => ({
                                        value: option.position,
                                        label: option.word,
                                        color: 'red'
                                      }))}
                                      placeholder={''}
                                      theme={selectThemeColors}
                                      //defaultValue={exerciseTypeOptions[0]}
                                      onChange={() => {
                                        
                                      }}
                                    />
                                  </div>
                                )}
                              </Fragment>
                              
                            ))
                          }
                          </Row>
                            

                            <div className='divider'>
                              <div className='divider-text'>
                              <Button color='primary' outline onClick={() => setShowCreateExerciseModal(true) }>
                                <Plus size={12} />
                              </Button>
                              </div>
                            </div>
                          
                        </Fragment>
                      )
                    }

                    if (exercise.type === 'choose_correct_option') {
                      const selectOptions = exercise.data.choose_correct_option.words

                      console.log(exercise.data.choose_correct_option.text)

                      const parts = exercise.data.choose_correct_option.text.split('$select').map((exItem, i, parts) => {
                        return exItem.split('\n').map(function(item, key) {
                          return (
                            <Row>
                              {item}
                              {i !== parts.length - 1 && (
                                  <div style={{ maxWidth: '150px'}}>
                                    <Select
                                      id='type'
                                      isClearable={false}
                                      className='react-select'
                                      classNamePrefix='select'
                                      options={selectOptions.map(option => ({
                                        value: option.isCorrect,
                                        label: option.word,
                                        color: 'red'
                                      }))}
                                      placeholder={''}
                                      theme={selectThemeColors}
                                      //defaultValue={exerciseTypeOptions[0]}
                                      onChange={() => {
                                        
                                      }}
                                    />
                                  </div>
                                )}
                            </Row>
                            
                          )
                        })
                      })
                      

                      return (
                        <Fragment>
                          {exercise.name && exercise.name !== '' && (
                            <span className='d-block text-start'>
                              <h4>{exercise.name}</h4>
                            </span>
                          )}
                          <span className='d-block text-end mb-1'>
                            
                            <X size={16} onClick={() => handleDeleteLessonExerciseClick(
                              store.selectedLesson.lesson.courseId,
                              store.selectedLesson.lesson.id,
                              store.selectedSection,
                              exercise.id
                            )} />
                          </span>
                          
                            <Row>
                          {
                            parts.map((part, i) => (
                              <Fragment>
                                {part}
                                
                              </Fragment>
                              
                            ))
                          }
                          </Row>
                            

                            <div className='divider'>
                              <div className='divider-text'>
                              <Button color='primary' outline onClick={() => setShowCreateExerciseModal(true) }>
                                <Plus size={12} />
                              </Button>
                              </div>
                            </div>
                          
                        </Fragment>
                      )
                    }

                    if (exercise.type === 'word_order') {
                      const selectOptions = Object.values(exercise.data.word_order.words).sort(() => Math.random() - 0.5)

                      return (
                        <Fragment>
                          {exercise.name && exercise.name !== '' && (
                            <span className='d-block text-start'>
                              <h4>{exercise.name}</h4>
                            </span>
                          )}
                          <span className='d-block text-end mb-1'>
                            
                            <X size={16} onClick={() => handleDeleteLessonExerciseClick(
                              store.selectedLesson.lesson.courseId,
                              store.selectedLesson.lesson.id,
                              store.selectedSection,
                              exercise.id
                            )} />
                          </span>
                          
                            <Row>
                          {
                            selectOptions.map(() => (
                              <Fragment>
                                {' '}
                                
                                  <div style={{ maxWidth: '150px'}}>
                                    <Select
                                      id='type'
                                      isClearable={false}
                                      className='react-select'
                                      classNamePrefix='select'
                                      options={selectOptions.map(option => ({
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
                                
                              </Fragment>
                              
                            ))
                          }
                          </Row>
                            <Button outline color='primary' className='mt-1'>
                              Перевірити
                            </Button>

                            <div className='divider'>
                              <div className='divider-text'>
                              <Button color='primary' outline onClick={() => setShowCreateExerciseModal(true) }>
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
                          {exercise.name && exercise.name !== '' && (
                            <span className='d-block text-start'>
                              <h4>{exercise.name}</h4>
                            </span>
                          )}
                          <span className='d-block text-end mb-1'>
                            
                            <X size={16} onClick={() => handleDeleteLessonExerciseClick(
                              store.selectedLesson.lesson.courseId,
                              store.selectedLesson.lesson.id,
                              store.selectedSection,
                              exercise.id
                            )} />
                          </span>
                          
                            <Row>
                              {exercise.data.voice_recording.text}
                            </Row>
                            <Button.Ripple outline color='danger' className='mt-1'>
                              <Mic size={16} />
                              <span className='align-middle ms-25'>Почати запис</span>
                            </Button.Ripple>

                            <div className='divider'>
                              <div className='divider-text'>
                              <Button color='primary' outline onClick={() => setShowCreateExerciseModal(true) }>
                                <Plus size={12} />
                              </Button>
                              </div>
                            </div>
                          
                        </Fragment>
                      )
                    }
                  })}

                  
                  {store.selectedLesson.lesson.sections.find(section => section.id === store.selectedSection).exercises.length === 0 && (
                    <Button color='primary' outline onClick={() => setShowCreateExerciseModal(true) }>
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
                  {store.selectedLesson.lesson.sections.map((section) => (
                    <ListGroupItem className='d-flex justify-content-between align-items-center'>
                      <span onClick={() => { dispatch(setActiveCourseLessonSection(section.id)) }}>
                        {store.selectedSection === section.id ? <b>{section.name}</b> : section.name }
                      </span>
                      <X size={16} onClick={() => handleDeleteLessonSectionClick(
                        store.selectedLesson.lesson.courseId,
                        store.selectedLesson.lesson.id,
                        section.id
                      )}/>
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
        show={showCreateExerciseModal}
        closeCreateModal={() => setShowCreateExerciseModal(false)}
        //createCourseSection={createCourseSection}
        lesson={store.selectedLesson.lesson}
        section={store.selectedSection}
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
