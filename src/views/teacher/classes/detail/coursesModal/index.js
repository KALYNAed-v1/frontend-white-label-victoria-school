import * as uuid from 'uuid'

import React, { Fragment, useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from "react-redux"

import { closeModal, getClassCourseLesson, setSelectedCourse, setSelectedLessonSection, getBack, classCourseShare } from './store'
import CardAction from '@components/card-actions'
import { attachCourseLesson } from "../store"

import Spinner from '@src/@core/components/spinner/Loading-spinner'

import LineTo, { SteppedLineTo } from 'react-lineto';
import parse from 'html-react-parser'

// ** Store & Actions
import {  Eye, Mic, PlusSquare, } from 'react-feather'


import Select from 'react-select'

import ReactPlayer from 'react-player'
import AudioPlayer from 'react-h5-audio-player'

import { selectThemeColors } from '@utils'

// ** Reactstrap Imports
import { Row, Col, Alert, Button, Card, CardBody, Input, ListGroup, ListGroupItem, Badge, Label, UncontrolledTooltip, CardTitle, UncontrolledPopover, PopoverHeader, PopoverBody, CardHeader, Modal, ModalBody, ModalFooter, ModalHeader, CardText, Nav, NavItem, NavLink, TabContent, TabPane } from 'reactstrap'


import '@styles/react/libs/flatpickr/flatpickr.scss'
import 'react-h5-audio-player/lib/styles.css'
import '@styles/base/pages/app-invoice.scss'
import '@styles/react/libs/react-select/_react-select.scss'
import reactStringReplace from 'react-string-replace'
import SortSentences from './exercises/SortSentences'
import ImageSet from './exercises/ImageSet'


const CoursesModal = ({ classId }) => {
  const store = useSelector(store => store.teacherClassCourses)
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
                              <Button outline color="danger" className='btn-icon me-1' id={`teacher-classes-lessons-view-${lesson.id}`} onClick={() => {
                                dispatch(getClassCourseLesson({
                                  lessonId: lesson.id,
                                  courseId: selectedCourse.id
                                }))
                              }}>
                                <Eye size={18} />
                              </Button>
                              <UncontrolledTooltip placement='top' target={`teacher-classes-lessons-view-${lesson.id}`}>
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

  const renderSortIntoColumns = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <Fragment>
        {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
          <span className='d-block text-start'>
            <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
          </span>
        )}
        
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
      <div className='divider'>
            <div className='divider-text'>
            
            </div>
          </div>
      </Fragment>
      
    )
  }

  const renderWordlist = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <Fragment>
        {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
          <span className='d-block text-start'>
            <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
          </span>
        )}
        {exercise.data.wordlist.propositions.map(item => {
        return (
          <ListGroupItem className='draggable' key={item.index}>
            <div className='d-flex align-items-center'>
              <div>
                <Button outline>
                  <PlusSquare size={20} />
                </Button>
              </div>
              <div style={{ marginLeft: 10 }}>
                <h5 className='mt-0'>{item.word}</h5>
                {item.translation}
              </div>
            </div>
          </ListGroupItem>
        )
      })}
      <div className='divider'>
            <div className='divider-text'>
            
            </div>
          </div>
      </Fragment>
    )
  }

  const renderSortSentances = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <Fragment>
        {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
          <span className='d-block text-start'>
            <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
          </span>
        )}
        <SortSentences exercise={exercise} />
      <div className='divider'>
            <div className='divider-text'>
            
            </div>
          </div>
      </Fragment>
    )
  }

  const renderImageSet = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <Fragment>
        {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
          <span className='d-block text-start'>
            <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
          </span>
        )}
        <ImageSet exercise={exercise} />
          <div className='divider'>
            <div className='divider-text'>
            
            </div>
          </div>
      </Fragment>
    )
  }

  const renderLabelThePictures = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <Fragment>
        {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
          <span className='d-block text-start'>
            <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
          </span>
        )}
        
        <Row className={'mt-3'}>
        {
          exercise.data.label_the_pictures.images.map((image) => {
            return (
              <Col md='6' lg='6'>
                <Card className='text-center mb-3'>
                  <CardBody>
                    <img height={'300'} style={{ maxHeight: '300px', height: '300px' }} className='img-fluid my-2' src={image.image.url} alt='Card cap' />
                    <CardText>
                      <Input
                        type="text"
                        value={image.text}
                        disabled={true}
                      />
                    </CardText>
                  </CardBody>
                </Card>
              </Col>
            )
          })
        }
      </Row>
      <div className='divider'>
            <div className='divider-text'>
            
            </div>
          </div>
      </Fragment>
      
    )
  }

  const renderWordOrder = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {    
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
            <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
          </span>
        )}
        
        {
          propositions.map((proposition, propositionIndex) => {
            const randKey = `word-order-${exercise.id}-${propositionIndex}`
            const isDisabled = true

            return (
              <Row style={{ marginTop: 50 }}>
                  {
                    proposition.words.map((word, wordPosition) => {
                      return (
                        <div style={{ display: 'inline-block', marginTop: 5, maxWidth: 'max-content'}}>
                          <Select
                            id='type'
                            menuPlacement='auto'
                            isClearable={false}
                            isDisabled={isDisabled}
                            className='react-select--inline'
                            classNamePrefix='select'
                            options={proposition.wordsRandom.map(option => ({
                              value: option,
                              label: option
                            }))}
                            value={{
                              label: word,
                              value: word
                            }}
                            placeholder={''}
                            theme={selectThemeColors}
                            styles={{
                              boxShadow: 'none',
                              menu: styles => ({ ...styles,                 
                                width: "max-content",
                                minWidth: "100%",
                                
                                boxShadow: 'none',
                              }),
                              control: styles => ({
                                ...styles,
                                
                                boxShadow: 'none',
                                "&:hover": {
                                  
                                  boxShadow: 'none',
                                },
                                "&:focus": {
                                  
                                  boxShadow: 'none',
                                }
                              })
                            }}
                          />
                        </div>
                      )
                    })
                  }
                  <Row>
                    <Col sm={11} md={11} lg={11}>
                      <Button outline color='primary' className='mt-1' disabled={true} onClick={() => {
                        
                      }}>
                        Перевірити
                      </Button>
                    </Col>
                    
                  </Row>
                  
                    
              </Row>
            );

          })
        }
        
          
          

          <div className='divider'>
            <div className='divider-text'>
            
            </div>
          </div>
        
      </Fragment>
    )
  }

  const renderTest = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <Fragment>
        {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                              <span className='d-block text-start'>
                                <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                              </span>
                            )}
        
        {
          exercise.data.test.map(question => {
            const isMultipleAnswers = question.answers.filter(qaf => qaf.isCorrect).length > 1;

            if (!isMultipleAnswers) {
              return (
                <Fragment>
                  <span className='d-block text-start mt-2'>
                    <h5>{question.index+1}. {question.text}</h5>
                  </span>
                  {
                    question.answers.map((qa) => {
                      let elem = null
                      //let myAnswer = store.userAnswers[exercise.id] ? store.userAnswers[exercise.id].find(ma => ma.questionIndex === question.index && ma.answer === qa.index) : null
                      //const isQuestionAnswerExist = store.userAnswers[exercise.id] ? store.userAnswers[exercise.id].find(ma => ma.questionIndex === question.index) : false

                      //const isCorrect = myAnswer && qa.isCorrect
                      let color = ''

                      // if (myAnswer) {
                      //   color = isCorrect ? 'form-check-success' : 'form-check-danger'
                      // }

                      elem = (
                        <div className={`form-check ${color}`}>
                          <Input
                            type='radio'
                            value={qa.index}
                            //onChange={answerTest(exercise, question.index, qa.index)}
                            disabled={true}
                            checked={false}
                          />
                          <Label className='form-check-label'>
                            {
                              qa.isCorrect ? (
                                <font color="green">{qa.answer}</font>
                              ) : (
                                qa.answer
                              )
                            }
                            
                          </Label>
                        </div>
                      )
                      
                      return (
                        <Row className='mt-1 d-block text-start'>
                          { elem }
                        </Row>
                      )
                    })
                  }
                </Fragment>
              )
            }
          })
        }
          
          <div className='divider'>
            <div className='divider-text'>
            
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
                                <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                              </span>
                            )}
        
        
          <Row>
            {exercise.data.true_false.map((prediction, i) => {
              //const userAnswer = store.userAnswers[exercise.id] ? store.userAnswers[exercise.id].find(ma => ma.index === prediction.index) : null
              let border = 'secondary'

              // if (userAnswer) {
              //   if (userAnswer.state === userAnswer.answer) {
              //     border = 'success'
              //   } else {
              //     border = 'danger'
              //   }
              // }

              return (
                <Fragment>
                  <span className='d-block text-start'>
                    <h5>{i+1}. {prediction.sentence}</h5>
                  </span>

                  <Row className='justify-content-around mt-1'>
                    <Col md={4}>
                      <Card
                        className={`bg-transparent justify-content-center ${'border-secondary'} shadow-none`}
                      >
                        <CardBody>
                          <CardTitle
                            className=""
                            tag='span'
                          >
                            TRUE
                          </CardTitle>
                        </CardBody>
                      </Card>
                    </Col>
                    <Col md={4}>
                      <Card
                        className={`bg-transparent ${'border-secondary'} shadow-none`}
                      >
                        <CardBody>
                          <CardTitle
                            tag='span'
                          >
                            FALSE
                          </CardTitle>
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
            
            </div>
          </div>
        
      </Fragment>
    )
  }

  const renderMatchTheWords = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    let leftWords = exercise.data.match_the_words.map((word) => ({ index: word.index,  word: word.words.left }))
    let rightWords = exercise.data.match_the_words.map((word) => ({ index: word.index,  word: word.words.right }))
    //const correctAnswers = store.userAnswers[exercise.id] ? store.userAnswers[exercise.id].filter((answer) => answer.left.index === answer.right.index) : []
    //const userAnswers = store.userAnswers[exercise.id] ? store.userAnswers[exercise.id] : []

    // leftWords = leftWords.filter(lw => {
    //   const isCorrect = correctAnswers.find(ca => ca.left.index === lw.index)

    //   return !isCorrect
    // })

    // rightWords = rightWords.filter(lw => {
    //   const isCorrect = correctAnswers.find(ca => ca.right.index === lw.index)

    //   return !isCorrect
    // }).sort(() => Math.random() - 0.5)

    return (
      <Fragment>
        {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                              <span className='d-block text-start'>
                                <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                              </span>
                            )}
        
        
          <Row>
            
            {leftWords.map((word, i) => {
              // const onClickLeft = answerMatchTheWords(exercise, word.index)
              // const onClickRight = answerMatchTheWords(exercise, rightWords[i].index)
              const randKey = `match-the-words-${exercise.id}-${exerciseNativeIndex}-${i}`

              let activeLeftColor = 'secondary'
              let activeRightColor = 'secondary'

              // if (selectedMatchTheWord) {
              //   if (selectedMatchTheWord.index === word.index) {
              //     if (selectedMatchTheWord.type === 'left') {
              //       activeLeftColor = 'info'
              //     } else {
              //       activeRightColor = 'info'
              //     }
              //   }
              // }

              return (
                <Fragment>
                  <Col md={12} className='row' style={{alignItems: 'center'}}>
                    <Col md='6' xl='6'>
                      
                        <Card className={`bg-transparent border-${activeLeftColor} shadow-none match-the-words-${exerciseNativeIndex}-${word.index}-left`}>
                          <CardHeader>
                            <span id={`${randKey}-answers`}>
                              <Eye size={14} />
                            </span>
                          </CardHeader>
                          <CardBody>
                            <CardTitle tag='h6'>{word.word}</CardTitle>
                          </CardBody>
                        </Card> 
                    </Col>
                    <Col md='6' xl='6'>
                      <Card className={`bg-transparent border-${activeRightColor} shadow-none match-the-words-${exerciseNativeIndex}-${word.index}-right`}>
                        <CardBody>
                          <CardTitle tag='h6'>{rightWords[i].word}</CardTitle>
                        </CardBody>
                      </Card>
                    </Col>
                  </Col>
                </Fragment>
              )
            })}
          </Row>
          
          <div className='divider'>
            <div className='divider-text'>
            
            </div>
          </div>
        
      </Fragment>
    )
  }

  const renderFillInGapsInline = (content) => {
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
          <Fragment>
            {parse(part.replace('[end]', ''))}
          </Fragment>
        );
      }

      const randKey = `fill-in-gaps-${uuid.v4()}`
      counter++;

      return (
        <Fragment>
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

        </Fragment>
      );
    })

    return (parts)
  }

  const renderFillInGaps = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <Fragment>
        {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                              <span className='d-block text-start'>
                                <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                              </span>
                            )}
        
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
          <div className='divider-text'></div>
        </div>
        
      </Fragment>
    )
  }

  const renderFillInGapsFromBox = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    let currentPosition = -1;
    const data = exercise.data.fill_in_gaps_from_box
    let sentences = data.text.replace(/<br\s*\/?>/mg,"\n").split('\n')

    return (
      <Fragment>
        {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                              <span className='d-block text-start'>
                                <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                              </span>
                            )}
        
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
                                <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                              </span>
                            )}
        
        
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
              
            </div>
          </div>
        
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
                      .selectedLesson &&
  
                      store
                      .selectedLesson
                      .sections.find(section => section.id === store.selectedLessonSection) && 
  
                      store
                      .selectedLesson
                      .sections.find(section => section.id === store.selectedLessonSection)
                      .exercises &&
                      
                      store
                      .selectedLesson
                      .sections.find(section => section.id === store.selectedLessonSection)
                      .exercises
                      .slice()
                      .sort((a, b) => {
                        return parseInt(a.position) - parseInt(b.position);
                      })
                      .map((exercise, exerciseNativeIndex, exerciseNativeArray) => {
                      if (exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n') {
                        exerciseIndex++;
                      }
                      
                      if (exercise.type === 'image') {
                        return (
                          <Fragment>
                            <Row>
                            {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                                <span className='d-block text-start'>
                                  <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                                </span>
                              )}
                            </Row>
                            
                            
                            <Row>
                              <img src={ exercise.data.image.url } />
                              
                              <div className='divider'>
                                <div className='divider-text'>
                                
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
                                  <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                                </span>
                              )}
                            
                            <Row>
                              <img src={ exercise.data.gif.url } />
  
                              <div className='divider'>
                                <div className='divider-text'>
                                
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
                                  <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                                </span>
                              )}
                           
                            <Row>
                              {exercise.data.video.url.includes('https://drive.google.com/') ? (
                                <iframe src={exercise.data.video.url} width={'100%'} height="480"></iframe>
                              ) : (
                                <ReactPlayer controls={true} url={exercise.data.video.url} width={'100%'} />
                              )}
                              
                              <div className='divider'>
                                <div className='divider-text'>
                                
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
                                  <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                                </span>
                              )}
                           
                            <Row>
                              <iframe src={exercise.data.wordwall_integration.url} width={'100%'} height="480" frameborder="0" allowfullscreen></iframe>
                              
                              <div className='divider'>
                                <div className='divider-text'>
                                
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
                                  <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                                </span>
                              )}
                           
                            <Row>
                              <iframe src={exercise.data.quizlet_integration.url} width={'100%'} height="500" scrolling="no" frameborder="0" allowfullscreen></iframe>
                              
                              <div className='divider'>
                                <div className='divider-text'>
                                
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
                                  <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                                </span>
                              )}
                           
                            <Row>
                              <iframe src={exercise.data.learningapps_integration.url} style={{border:'0px', width:'100%', height:'500px'}} allowfullscreen="true" webkitallowfullscreen="true" mozallowfullscreen="true"></iframe>
                              
                              <div className='divider'>
                                <div className='divider-text'>
                                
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
                                  <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                                </span>
                              )}
                           
                            <Row>
                              <iframe width="768" height="432" src={exercise.data.miro_integration.url} frameBorder="0" scrolling="no" allowFullScreen></iframe>
                              
                              <div className='divider'>
                                <div className='divider-text'>
                                
                                </div>
                              </div>
                            </Row>
                          </Fragment>
                        )
                      }

                      if (exercise.type === 'figma') {
                        return (
                          <Fragment>
                            {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                                <span className='d-block text-start'>
                                  <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                                </span>
                              )}
                           
                            <Row>
                              <iframe width="800" height="450" src={exercise.data.figma.url} allowFullScreen></iframe>
                              
                              <div className='divider'>
                                <div className='divider-text'>
                                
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
                                  <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                                </span>
                              )}
                            
                            <Row>
                            {
                                                        exercise.data.audio.type === 'google_drive' && (
                                                          <iframe src={exercise.data.audio.url} width="100%" allow="autoplay"></iframe>
                                                        )
                                                      }
                            
                                                      {
                                                        ['file', 'link'].includes(exercise.data.audio.type) || !exercise.data.audio.type ? (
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
                                                        ) : null
                                                      }
  
                            <div className='d-flex p-1 border'>
                              <span>
                                {exercise.data.audio.script && parse(exercise.data.audio.script)}
                              </span>
                            </div>
                            <div className='divider'>
                              <div className='divider-text'>
                              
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
                                  <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                                </span>
                              )}
                            
                            <Row>
                              <Button color='primary' outline href={exercise.data.external_link.url} target="_blank">
                                Перейти за посиланням
                              </Button>
  
                              <div className='divider'>
                                <div className='divider-text'>
                                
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
                                  <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                                </span>
                              )}
                            
                            <Row>
                              <Alert color={exercise.data.notify.color}>
                                <div className='alert-body'>
                                  {parse(exercise.data.notify.text)}
                                </div>
                                
                              </Alert>
  
                              <div className='divider'>
                                <div className='divider-text'>
                                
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
                                  <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                                </span>
                              )}
                              
                              <Row>
                                { exercise.data.article.image && <img className='pb-2' src={ exercise.data.article.image.url } /> }
                                <Col xs={12}>
                                    <h4>{ parse(exercise.data.article.heading) }</h4>
                                  </Col>
                                  <Col xs={12}>
                                    
                                    { parse(exercise.data.article.text) }
                                    
                                  </Col>
                                <div className='divider'>
                                  <div className='divider-text'>
                                  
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
                                  <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                                </span>
                              )}
                              
                              <Row>
                                <Col xs={12}>
                                    <h4>{ exercise.data.article.heading }</h4>
                                  </Col>
                                  <Col xs={12}>
                                    
                                    { parse(exercise.data.article.text) }
                                    
                                  </Col>
                                <div className='divider'>
                                  <div className='divider-text'>
                                  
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
                                  <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                                </span>
                              )}
                              
                              <Row>
                                { exercise.data.article.image && <img className='pb-2' src={ exercise.data.article.image.url } /> }
                                <Col xs={12}>
                                    <h4>{ parse(exercise.data.article.heading) }</h4>
                                </Col>
                                <Col xs={12}>
                                <Label className='form-label' for='articleText'>
                                  Напишіть текст:
                                </Label>
                                <Input
                                  disabled={true}
                                  type='textarea' 
                                  id='articleText' 
                                  rows='5' 
                                  placeholder='Введіть текст статті' 
                                  //defaultValue={store.userAnswers[exercise.id] ? store.userAnswers[exercise.id] : '' }
                                  />
                              </Col>
                                <div className='divider'>
                                  <div className='divider-text'>
                                  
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
                                  <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                                </span>
                              )}
                            
                            <Row>
                              <iframe src={exercise.data.pdf.url} width="640" height="640" allow="autoplay"></iframe>
  
                              <div className='divider'>
                                <div className='divider-text'>
                                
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
  
                      if (exercise.type === 'true_false') {
                        return renderTrueFalse(exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArray.length)
                      }
  
                      if (exercise.type === 'test') {
                        return renderTest(exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArray.length)
                      }
  
                      if (exercise.type === 'word_order') {
                        return renderWordOrder(exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArray.length)
                      }

                      if (exercise.type === 'sort_into_columns') {
                        return renderSortIntoColumns(exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArray.length)
                      }

                      if (exercise.type === 'label_the_pictures') {
                        return renderLabelThePictures(exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArray.length)
                      }

                      if (exercise.type === 'wordlist') {
                        return renderWordlist(exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArray.length)
                      }

                      if (exercise.type === 'image_set') {
                        return renderImageSet(exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArray.length)
                      }

                      if (exercise.type === 'sort_sentences') {
                        return renderSortSentances(exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArray.length)
                      }
  
                      if (exercise.type === 'voice_recording') {
  
                        return (
                          <Fragment>
                            {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                                <span className='d-block text-start'>
                                  <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                                </span>
                              )}
                            
                            
                              <Row>
                                {parse(exercise.data.voice_recording.text)}
                              </Row>
                              <Button.Ripple outline color='danger' className='mt-1'>
                                <Mic size={16} />
                                <span className='align-middle ms-25'>Почати запис</span>
                              </Button.Ripple>
  
                              <div className='divider'>
                                <div className='divider-text'>
                                
                                </div>
                              </div>
                            
                          </Fragment>
                        )
                      }
                    })}
                  </CardBody>
                </Card>
              </Fragment>
            </Col>
            <Col xl={4} md={4} sm={12}>
            <Fragment>
              <Card className='invoice-action-wrapper'>
                <CardBody>
                  
                  <ListGroup block className='mb-75'>
                    {store.selectedLesson && store.selectedLesson.sections.filter(section => !section.isHomework).map((section) => (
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
            <Fragment>
              <Card className='invoice-action-wrapper'>
                <CardBody>
                  
                  <ListGroup block className='mb-75'>
                    {store.selectedLesson && store.selectedLesson.sections.filter(section => section.isHomework).map((section) => (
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
    )
  }

  return (
    <Modal
        isOpen={store.isModalOpened}
        toggle={() => dispatch(closeModal())}
        className={`modal-dialog-centered modal-fullscreen`}
        fullscreen={true}
        scrollable
        autoFocus={true}
        returnFocusAfterClose={false}
        backdrop={'static'}
        keyboard={false}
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