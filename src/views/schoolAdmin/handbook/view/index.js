// ** React Imports
import React, { Fragment, useEffect, useRef, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import * as uuid from 'uuid'
import toast from 'react-hot-toast'
import LineTo from 'react-lineto';
import parse from 'html-react-parser'

// ** Store & Actions
import { useSelector, useDispatch } from 'react-redux'
import { Search, Inbox, Camera, ArrowLeft, X, Plus, Eye, Edit, Mic, ArrowUp, ArrowDown, Edit2, Clipboard, MoreVertical } from 'react-feather'

import Swal from 'sweetalert2'
import Select from 'react-select'
import withReactContent from 'sweetalert2-react-content'
import ReactPlayer from 'react-player'
import AudioPlayer from 'react-h5-audio-player'

import { selectThemeColors } from '@utils'
import Spinner from '@src/@core/components/spinner/Loading-spinner'

// ** Reactstrap Imports
import { Row, Col, Alert, Button, Card, CardBody, Input, ListGroup, ListGroupItem, Badge, Label, UncontrolledTooltip, CardTitle, UncontrolledButtonDropdown, DropdownToggle, DropdownMenu, DropdownItem, CardText } from 'reactstrap'
import { getHandbook, setActiveCourseLessonSection } from './store'

import useApi from '@src/api'

import '@styles/react/libs/flatpickr/flatpickr.scss'
import 'react-h5-audio-player/lib/styles.css'
import '@styles/base/pages/app-invoice.scss'
import '@styles/react/libs/react-select/_react-select.scss'

export const escapedNewLineToLineBreakTag = (string) => {
  if (!string) {
    return ''
  }

  return string.split('\n').map((item, index) => {
    return (index === 0) ? item : [<br key={index} />, item]
  })
}

const MySwal = withReactContent(Swal)

const HandbookView = () => {
  const [showCreateSectionModal, setShowCreateSectionModal] = useState(false)
  const [showCreateExerciseModal, setShowCreateExerciseModal] = useState(false)
  const [showEditSectionModal, setShowEditSectionModal] = useState(false)
  const [selectedPosition, setSelectedPosition] = useState(0)
  const [editSelectedSection, setEditSelectedSection] = useState(null)
  const [sectionPosition, setSectionPoosition] = useState(1)

  // ** Store Vars
  const store = useSelector(state => state.schoolAdminHandbookView)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  // ** Hooks
  const { id } = useParams()

  // ** Get suer on mount
  useEffect(() => {
    console.log(id)
    dispatch(getHandbook(id))
  }, [id])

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
                          
                          </Row>
                          
                          <Row>
                            <img src={ exercise.data.image.url } />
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
                          
                          <Row>
                            <img src={ exercise.data.gif.url } />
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
                         
                          <Row>
                            {exercise.data.video.url.includes('https://drive.google.com/') ? (
                              <iframe src={exercise.data.video.url} width={'100%'} height="480"></iframe>
                            ) : (
                              <ReactPlayer  controls={true} url={exercise.data.video.url} width={'100%'} />
                            )}
                            
              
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
                          <Row>
                            <iframe width="768" height="432" src={exercise.data.miro_integration.url} frameBorder="0" scrolling="no" allowFullScreen></iframe>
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
                          
                          <Row>
                            <Button color='primary' outline href={exercise.data.external_link.url} target="_blank">
                              Перейти за посиланням
                            </Button>

              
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
                          
                          <Row>
                            <Alert color={exercise.data.notify.color}>
                              <div className='alert-body'>
                                {parse(exercise.data.notify.text)}
                              </div>
                              
                            </Alert>

              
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
                            
                            <Row>
                              { exercise.data.article.image && <img className='pb-2' src={ exercise.data.article.image.url } /> }
                              <Col xs={12}>
                                  <h4>{ parse(exercise.data.article.heading) }</h4>
                                </Col>
                                <Col xs={12}>
                                  {parse(exercise.data.article.text)}
                                </Col>
                              
                                
                              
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
                            
                            <Row>
                              <Col xs={12}>
                                  <h4>{ parse(exercise.data.article.heading) }</h4>
                                </Col>
                                <Col xs={12}>
                                  {parse(exercise.data.article.text)}
                                </Col>
                             
                            </Row>
                          </Fragment>
                        )
                      }

                      

                    if (exercise.type === 'pdf') {
                      return (
                        <Fragment>
                          {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                              <span className='d-block text-start'>
                                <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                              </span>
                            )}
                          
                          <Row>
                            <iframe src={exercise.data.pdf.url} width="640" height="640" allow="autoplay"></iframe>

              
                          </Row>
                        </Fragment>
                      )
                    }

                  }})}

                  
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
      <h4 className='alert-heading'>Інструкції не існує</h4>
      <div className='alert-body'>
      Інструкції з ідентифікатором: {id} не існує. Перейти на список всіх інструкцій: <Link to='/handbook'>Список курсів</Link>
      </div>
    </Alert>
  )
}
export default HandbookView
