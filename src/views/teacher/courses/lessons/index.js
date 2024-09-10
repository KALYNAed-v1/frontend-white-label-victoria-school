// ** React Imports
import React, { Fragment, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import * as uuid from 'uuid'
import LineTo from 'react-lineto';
import parse from 'html-react-parser'

// ** Store & Actions
import { useSelector, useDispatch } from 'react-redux'
import { ArrowLeft, X, Plus, Mic, ArrowUp, ArrowDown, Edit2 } from 'react-feather'

import Select from 'react-select'
import ReactPlayer from 'react-player'

import { selectThemeColors } from '@utils'
import Spinner from '@src/@core/components/spinner/Loading-spinner'

// ** Reactstrap Imports
import { Row, Col, Alert, Button, Card, CardBody, Input, ListGroup, ListGroupItem, Badge, Label, UncontrolledTooltip, CardTitle, CardText } from 'reactstrap'
import { getCourseLesson, setActiveCourseLessonSection } from './store'


import '@styles/react/libs/flatpickr/flatpickr.scss'
import 'react-h5-audio-player/lib/styles.css'
import '@styles/base/pages/app-invoice.scss'
import '@styles/react/libs/react-select/_react-select.scss'
import reactStringReplace from 'react-string-replace';

export const escapedNewLineToLineBreakTag = (string) => {
  if (!string) {
    return ''
  }

  return string.split('\n').map((item, index) => {
    return (index === 0) ? item : [<br key={index} />, item]
  })
}

const CourseLessonView = () => {
  // ** Store Vars
  const store = useSelector(state => state.teacherCoursesLessonDetail)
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
        return parse(part.replace('[end]', ''));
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

  const renderTest = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <Fragment>
        {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
          <span className='d-block text-start'>
            <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
          </span>
        )}
        <span className='d-block text-end mb-1'>
          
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
            
          </div>
        
      </Fragment>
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
        <span className='d-block text-end mb-1'>
          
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
                          <CardTitle className="" tag='span'>Правильно</CardTitle>
                        </CardBody>
                      </Card>
                    </Col>
                    <Col md={4}>
                      <Card className={`bg-transparent border-${parseInt(prediction.state) === 0 ? 'success' : 'secondary'} shadow-none`}>
                        <CardBody>
                          <CardTitle tag='span'>Неправильно</CardTitle>
                        </CardBody>
                      </Card>
                    </Col>
                  </Row>
                </Fragment>
              )
            })}
          </Row>
          
          <div className='divider'>
            
          </div>
        
      </Fragment>
    )
  }

  const renderMatchTheWords = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <Fragment>
        {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
          <span className='d-block text-start'>
            <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
          </span>
        )}
        <span className='d-block text-end mb-1'>
          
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
                    <LineTo fromAnchor="right" delay="0"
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
            
          </div>
        
      </Fragment>
    )
  }

  const renderFillInGaps = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <Fragment>
        {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
          <span className='d-block text-start'>
            <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
          </span>
        )}
        <span className='d-block text-end mb-1'>
          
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
      return null;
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
            <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
          </span>
        )}
        <span className='d-block text-end mb-1'>
          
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
        <span className='d-block text-end mb-1'>
          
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
                          <span className='d-block text-end mb-1'>
                            
                          </span>
                          </Row>
                          
                          
                          <Row>
                            <img src={ exercise.data.image.url } />
                            
                            <div className='divider'>
                              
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
                          <span className='d-block text-end mb-1'>
                            
                          </span>
                          <Row>
                            <img src={ exercise.data.gif.url } />

                            <div className='divider'>
                              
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
                         <span className='d-block text-end mb-1'>
                            
                          </span>
                          <Row>
                            {exercise.data.video.url.includes('https://drive.google.com/') ? (
                              <iframe src={exercise.data.video.url} width={'100%'} height="480"></iframe>
                            ) : (
                              <ReactPlayer controls={true} url={exercise.data.video.url} width={'100%'} />
                            )}
                            
                            <div className='divider'>
                              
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
                         <span className='d-block text-end mb-1'>
                            
                          </span>
                          <Row>
                            <iframe src={exercise.data.wordwall_integration.url} width={'100%'} height="480" frameborder="0" allowfullscreen></iframe>
                            
                            <div className='divider'>
                              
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
                         <span className='d-block text-end mb-1'>
                            
                          </span>
                          <Row>
                            <iframe src={exercise.data.quizlet_integration.url} width={'100%'} height="500" frameborder="0" allowfullscreen></iframe>
                            
                            <div className='divider'>
                              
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
                         <span className='d-block text-end mb-1'>
                            
                          </span>
                          <Row>
                            <iframe src={exercise.data.learningapps_integration.url} style={{border:'0px', width:'100%', height:'500px'}} allowfullscreen="true" webkitallowfullscreen="true" mozallowfullscreen="true"></iframe>
                            
                            <div className='divider'>
                              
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
                         <span className='d-block text-end mb-1'>
                            
                          </span>
                          <Row>
                            <iframe width="768" height="432" src={exercise.data.miro_integration.url} frameBorder="0" scrolling="no" allowFullScreen></iframe>
                            
                            <div className='divider'>
                              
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
                          <span className='d-block text-end mb-1'>
                            
                          </span>
                          <Row>
                          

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
                          <span className='d-block text-end mb-1'>
                            
                          </span>
                          <Row>
                            <Button color='primary' outline href={exercise.data.external_link.url} target="_blank">
                              Перейти за посиланням
                            </Button>

                            <div className='divider'>
                              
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
                          <span className='d-block text-end mb-1'>
                            
                          </span>
                          <Row>
                            <Alert color={exercise.data.notify.color}>
                              <div className='alert-body'>
                                {parse(exercise.data.notify.text)}
                              </div>
                              
                            </Alert>

                            <div className='divider'>
                              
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
                            <span className='d-block text-end mb-1'>
                              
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
                            <span className='d-block text-end mb-1'>
                              
                            </span>
                            <Row>
                              <Col xs={12}>
                                  <h4>{ parse(exercise.data.article.heading) }</h4>
                                </Col>
                                <Col xs={12}>
                                  {parse(exercise.data.article.text)}
                                </Col>
                              <div className='divider'>
                                
                                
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
                            <span className='d-block text-end mb-1'>
                              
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
                          <span className='d-block text-end mb-1'>
                            
                          </span>
                          <Row>
                            <iframe src={exercise.data.pdf.url} width="640" height="640" allow="autoplay"></iframe>

                            <div className='divider'>
                              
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

                    if (exercise.type === 'sort_into_columns') {
                      return renderSortIntoColumns(exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArray.length)
                    }

                    if (exercise.type === 'label_the_pictures') {
                      return renderLabelThePictures(exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArray.length)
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
                                <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                              </span>
                            )}
                          <span className='d-block text-end mb-1'>
                            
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
                              
                            </div>
                          
                        </Fragment>
                      )
                    }

                    if (exercise.type === 'voice_recording') {

                      return (
                        <Fragment>
                          {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                              <span className='d-block text-start'>
                                <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                              </span>
                            )}
                          <span className='d-block text-end mb-1'>
                            
                          </span>
                          
                            <Row>
                              {parse(exercise.data.voice_recording.text)}
                            </Row>
                            <Button.Ripple outline color='danger' className='mt-1'>
                              <Mic size={16} />
                              <span className='align-middle ms-25'>Почати запис</span>
                            </Button.Ripple>

                            <div className='divider'>
                             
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
      <h4 className='alert-heading'>Уроку не існує</h4>
      <div className='alert-body'>
        Уроку з ідентифікатором: {id} не існує. Перейти на список всіх курсів: <Link to='/courses'>Список курсів</Link>
      </div>
    </Alert>
  )
}
export default CourseLessonView
