// ** React Imports
import React, { Fragment, useEffect, useRef, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import * as uuid from 'uuid'
import toast from 'react-hot-toast'
import LineTo, { SteppedLineTo } from 'react-lineto';
import axios from 'axios';

import Spinner from '@src/@core/components/spinner/Loading-spinner'

// ** Store & Actions
import { useSelector, useDispatch } from 'react-redux'
import {  Mic, Play, } from 'react-feather'


import Select from 'react-select'

import ReactPlayer from 'react-player'
import AudioPlayer from 'react-h5-audio-player'

import { selectThemeColors } from '@utils'

import { usePopper, createPopper } from 'react-popper';

// ** Reactstrap Imports
import { Row, Col, Alert, Button, Card, CardBody, Input, ListGroup, ListGroupItem, Badge, Label, UncontrolledTooltip, CardTitle, Modal, ModalHeader, ModalBody, ModalFooter, Popover, PopoverHeader, PopoverBody } from 'reactstrap'
import { setActiveCourseLessonSection } from './store'

import useApi from '@src/api'

import '@styles/react/libs/flatpickr/flatpickr.scss'
import 'react-h5-audio-player/lib/styles.css'
import '@styles/base/pages/app-invoice.scss'
import '@styles/react/libs/react-select/_react-select.scss'

export const escapedNewLineToLineBreakTag = (string) => {
  return string.split('\n').map((item, index) => {
    return (index === 0) ? item : [<br key={index} />, item]
  })
}

const PersonalLessonView = ({ store }) => {
  // ** Store Vars
  const dispatch = useDispatch()
  const navigate = useNavigate()

  // ** Hooks
  const [isTranslateModalOpened, setTranslateModalOpened] = useState(false);
  const [isTranslationLoading, setTranslationLoading] = useState(false)
  const [selectionTranslate, setSelectionTranslate] = useState(null)
  const [translationText, setTranslationText] = useState(null)
  const [translationErrorText, setTranslationErrorText] = useState(null)
  const [rangeRect, setRangeRect] = useState(null)
  const [popperElement, setPopperElement] = useState(null);

  function generateGetBoundingClientRect() {
    return () => ({
        width: rangeRect.width || 0,
        height: rangeRect.height || 0,
        top: rangeRect.top || 0,
        right: rangeRect.right || 0,
        bottom: rangeRect.bottom || 0,
        left: rangeRect.left || 0,
    });
  }

  const popper = usePopper(rangeRect, popperElement);

  // useEffect(() => {
  //   if (popper && popper.update) {
  //     popper.update().then(() => {

  //     })
  //   }
    
  // }, [rangeRect])

  const translate = (e) => {
    const selection = window.getSelection()

    if (selection && selection.focusNode && selection.focusNode.parentElement.closest(".translation-area")) {
      if (selection.toString().trim().length > 0 && !translationText) {
        selection.getRangeAt(0).expand('word')
        setRangeRect(selection.getRangeAt(0))
        setSelectionTranslate(selection)
        setTranslateModalOpened(true)
        
        setTranslationErrorText(null)

        if (selection.toString().length > 100) {
          setTranslationErrorText('Довжина строки не повинна перевищувати 100 символів')
        } else {
          setTranslationLoading(true)
          axios
            .post(
              'https://translation.googleapis.com/language/translate/v2',
              {},
              {
                params: {
                  q: selection.toString(),
                  target: 'uk',
                  key: 'AIzaSyD8FVrdAjrvPP2ZXYnqzy8jQWRaOWI0oEI'
                }
              }
            )
            .then((response) => {
              setTranslationErrorText(null)
              setTranslationText(response.data.data.translations[0].translatedText)
              setTranslationLoading(false)
            })
            .catch((err) => {
              setTranslationErrorText(err)
              console.log('rest api error', err);
            })
        }
      } else {
        setRangeRect(null)
        setSelectionTranslate(null)
        setTranslateModalOpened(false)
        setTranslationErrorText(null)
        setTranslationText(null)
      }
    }
  }

  useEffect(() => {
    // Translation listener
    // document.addEventListener('selectionchange', translationSelection)
    // document.addEventListener('ontouchend', translate)
    document.addEventListener('mouseup', translate)

    return () => {
      // document.removeEventListener('selectionchange', translationSelection)
      // document.removeEventListener('ontouchend', translate)
      document.removeEventListener('mouseup', translate)
    }
  }, []);

  //console.log('Range', popper)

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
            {part.replace('[end]', '')}
          </Fragment>
        );
      }

      const randKey = `fill-in-gaps-${uuid.v4()}`
      counter++;

      return (
        <Fragment>
          {part}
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

        </Fragment>
      );
    })

    return (parts)
  }

  const renderTest = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <Fragment>
        {exercise.name && exercise.name !== '' && (
          <span className='d-block text-start'>
            <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {exercise.name}</h4>
          </span>
        )}
        
        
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
                            <Input type='checkbox' />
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
                            <Input type='radio' />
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
            
            </div>
          </div>
        
      </Fragment>
    )
  }


  const renderTrueFalse = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <Fragment>
        {exercise.name && exercise.name !== '' && (
          <span className='d-block text-start'>
            <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {exercise.name}</h4>
          </span>
        )}
        
        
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
            <div className='divider-text'>
            
            </div>
          </div>
        
      </Fragment>
    )
  }

  const renderMatchTheWords = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <Fragment>
        {exercise.name && exercise.name !== '' && (
          <span className='d-block text-start'>
            <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {exercise.name}</h4>
          </span>
        )}
        
        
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
            <div className='divider-text'>
            
            </div>
          </div>
        
      </Fragment>
    )
  }

  const renderFillInGaps = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <Fragment>
        {exercise.name && exercise.name !== '' && (
          <span className='d-block text-start'>
            <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {exercise.name}</h4>
          </span>
        )}
        
        
          <Row>
            {exercise.data.fill_in_gaps.sentences.map(sentence => renderFillInGapsInline(renderFillInGapsSentence(sentence)))}
          </Row>
          
          <div className='divider'>
            <div className='divider-text'>
            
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
            {part.replace('[end]', '')}
          </Fragment>
        );
      }

      const randKey = `fill-in-gaps-from-box-${uuid.v4()}`

      return (
        <Fragment>
          <section className='d-flex align-items-end ml-1 me-1'>
          {part}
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
          <section className="exercise-answer-dot-wrapper">
            <div className="exercise-answer-dot exercise-answer-dot-selected"></div>
            <div className="exercise-answer-dot"></div>
            <div className="exercise-answer-dot"></div>
          </section>
          {/* <UncontrolledTooltip placement='top' target={randKey}>
            {
              sentence.words[counter].words && sentence.words[counter].words.find(w => w.isCurrect) ? 
              sentence.words[counter].words.find(w => w.isCurrect).word : ''
            }
          </UncontrolledTooltip> */}
  </section>
        </Fragment>
      );
    })

    return (parts)
  }

  const renderFillInGapsFromBox = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <Fragment>
        {exercise.name && exercise.name !== '' && (
          <span className='d-block text-start'>
            <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {exercise.name}</h4>
          </span>
        )}
        
        
          <Row>
            {renderFillInGapsFromBoxInline(renderFillInGapsFromBoxSentences(exercise.data.fill_in_gaps_from_box))}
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
        {exercise.name && exercise.name !== '' && (
          <span className='d-block text-start'>
            <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {exercise.name}</h4>
          </span>
        )}
        
        
          <Row>
            {exercise.data.choose_correct_option.sentences.map(sentence => renderChooseCorrectOptionInline(renderChooseCorrectOptionSentence(sentence)))}
          </Row>
          
          <div className='divider'>
            <div className='divider-text'>
              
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
            {part.replace('[end]', '')}
          </Fragment>
        );
      }

      const randKey = `choose-correct-option-${uuid.v4()}`
      counter++;

      const options = sentence.words[counter].words;

      return (
        <Fragment>
          {part}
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

        </Fragment>
      );
    })

    return (parts)
  }

  let initAudio = (phrase) => {
    console.log(phrase)
    const utterThis = new SpeechSynthesisUtterance(phrase);
    utterThis.voice = window.speechSynthesis.getVoices()[0];
    window.speechSynthesis.speak(utterThis);
  };

  let exerciseIndex = 0;

  return (
    <Fragment>
      <div className='invoice-add-wrapper'>
        <Row className='invoice-add'>
          <Col xl={8} md={8} sm={12}>
            <Fragment>
              <Card className='invoice-preview-card' >
              {
                    isTranslateModalOpened && (
                      <div id="translate-popover-el" ref={setPopperElement} style={{...popper.styles.popper, zIndex: 1000}} {...popper.attributes.popper}>
                        <Card style={{border: '1px'}}>
                          { isTranslationLoading ? (
                            <CardBody>
                              <Spinner />
                            </CardBody>
                          ) : (
                            <Fragment>
                              { translationErrorText ? (
                                <CardBody >
                                  {translationErrorText}
                                </CardBody>
                              ) : (
                                <CardBody>
                                  <div class="d-flex">
                                    <div class="avatar rounded me-1 bg-light-primary" onClick={(e) => {
                                      e.preventDefault()
                                          initAudio(selectionTranslate.toString())
                                        }}>
                                      <span class="avatar-content">
                                        
                                          <Play size={14} />
                                        
                                        
                                      </span>
                                    </div>
                                    <div>
                                      <h6 class="mb-0">{selectionTranslate.toString()}</h6>
                                      <small>{translationText}</small>
                                    </div>
                                  </div>
                                
                                </CardBody>
                              )}
                            </Fragment>
                          ) }
                          
                        </Card>
                      </div>
                    )
                  }
                <CardBody className='invoice-padding translation-area'>
                  
                                
                  { store
                    .class
                    .courseLesson
                    .sections.find(section => section.id === store.selectedSection) && 

                    store
                    .class
                    .courseLesson
                    .sections.find(section => section.id === store.selectedSection)
                    .exercises &&
                    
                    store
                    .class
                    .courseLesson
                    .sections.find(section => section.id === store.selectedSection)
                    .exercises
                    .slice()
                    .sort((a, b) => {
                      return parseInt(a.position) - parseInt(b.position);
                    })
                    .map((exercise, exerciseNativeIndex, exerciseNativeArray) => {
                    if (exercise.name && exercise.name !== '') {
                      exerciseIndex++;
                    }
                    
                    if (exercise.type === 'image') {
                      return (
                        <Fragment>
                          <Row>
                          {exercise.name && exercise.name !== '' && (
                            <span className='d-block text-start'>
                              <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {exercise.name}</h4>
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
                          {exercise.name && exercise.name !== '' && (
                            <span className='d-block text-start'>
                              <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {exercise.name}</h4>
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
                          {exercise.name && exercise.name !== '' && (
                            <span className='d-block text-start'>
                              <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {exercise.name}</h4>
                            </span>
                          )}
                         
                          <Row>
                            {exercise.data.video.url.includes('https://drive.google.com/') ? (
                              <iframe src={exercise.data.video.url} width={'100%'} height="480"></iframe>
                            ) : (
                              <ReactPlayer url={exercise.data.video.url} width={'100%'} />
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
                          {exercise.name && exercise.name !== '' && (
                            <span className='d-block text-start'>
                              <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {exercise.name}</h4>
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
                          {exercise.name && exercise.name !== '' && (
                            <span className='d-block text-start'>
                              <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {exercise.name}</h4>
                            </span>
                          )}
                         
                          <Row>
                            <iframe src={exercise.data.quizlet_integration.url} width={'100%'} height="500" frameborder="0" allowfullscreen></iframe>
                            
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
                          {exercise.name && exercise.name !== '' && (
                            <span className='d-block text-start'>
                              <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {exercise.name}</h4>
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
                          {exercise.name && exercise.name !== '' && (
                            <span className='d-block text-start'>
                              <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {exercise.name}</h4>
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

                    if (exercise.type === 'audio') {
                      return (
                        <Fragment>
                          {exercise.name && exercise.name !== '' && (
                            <span className='d-block text-start'>
                              <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {exercise.name}</h4>
                            </span>
                          )}
                          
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
                              {exercise.data.audio.script && escapedNewLineToLineBreakTag(exercise.data.audio.script)}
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
                          {exercise.name && exercise.name !== '' && (
                            <span className='d-block text-start'>
                              <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {exercise.name}</h4>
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
                          {exercise.name && exercise.name !== '' && (
                            <span className='d-block text-start'>
                              <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {exercise.name}</h4>
                            </span>
                          )}
                          
                          <Row>
                            <Alert color={exercise.data.notify.color}>
                              <div className='alert-body'>
                                {escapedNewLineToLineBreakTag(exercise.data.notify.text)}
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
                            {exercise.name && exercise.name !== '' && (
                              <span className='d-block text-start'>
                                <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {exercise.name}</h4>
                              </span>
                            )}
                            
                            <Row>
                              { exercise.data.article.image && <img className='pb-2' src={ exercise.data.article.image.url } /> }
                              <Col xs={12}>
                                  <h4>{ exercise.data.article.heading }</h4>
                                </Col>
                                <Col xs={12}>
                                  <span style={{ textAlign: 'left', alignContent: 'flex-start', whiteSpace: "pre-wrap" }}>
                                  { escapedNewLineToLineBreakTag(exercise.data.article.text) }
                                  </span>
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
                            {exercise.name && exercise.name !== '' && (
                              <span className='d-block text-start'>
                                <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {exercise.name}</h4>
                              </span>
                            )}
                            
                            <Row>
                              <Col xs={12}>
                                  <h4>{ exercise.data.article.heading }</h4>
                                </Col>
                                <Col xs={12}>
                                  <span style={{ textAlign: 'left', alignContent: 'flex-start', whiteSpace: "pre-wrap" }}>
                                  { escapedNewLineToLineBreakTag(exercise.data.article.text) }
                                  </span>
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
                            {exercise.name && exercise.name !== '' && (
                              <span className='d-block text-start'>
                                <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {exercise.name}</h4>
                              </span>
                            )}
                            
                            <Row>
                              { exercise.data.article.image && <img className='pb-2' src={ exercise.data.article.image.url } /> }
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
                              <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {exercise.name}</h4>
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

                    // if (exercise.type === 'match_the_words') {
                    //   return renderMatchTheWords(exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArray.length)
                    // }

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
                          {exercise.name && exercise.name !== '' && (
                            <span className='d-block text-start'>
                              <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {exercise.name}</h4>
                            </span>
                          )}
                          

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
                              <h4><Badge color='primary'>1.{exerciseIndex}</Badge> {exercise.name}</h4>
                            </span>
                          )}
                            <Row>
                              {exercise.data.voice_recording.text}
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
                  {store.class.courseLesson.sections.map((section) => (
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
  )
  
}
export default PersonalLessonView
