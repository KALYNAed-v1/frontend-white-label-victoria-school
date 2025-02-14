// ** React Imports
import React, { Fragment, useEffect, useRef, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import * as uuid from 'uuid'
import toast from 'react-hot-toast'
import LineTo, { SteppedLineTo } from 'react-lineto';
import { useSpeechSynthesis } from 'react-speech-kit';
import axios from 'axios';
import WS from '../../../../@core/ws'
import parse from 'html-react-parser'

import Spinner from '@src/@core/components/spinner/Loading-spinner'

import Avatar from '@components/avatar'

// ** Store & Actions
import { useSelector, useDispatch } from 'react-redux'
import {  Mic, Eye, Play, FileText, Book, MessageSquare, } from 'react-feather'


import Select from 'react-select'

import ReactPlayer from 'react-player'

import { selectThemeColors } from '@utils'

import { usePopper } from 'react-popper';

// ** Reactstrap Imports
import { Row, Col, Alert, Button, Card, CardBody, Input, ListGroup, ListGroupItem, Badge, Label, UncontrolledTooltip, CardTitle, Modal, ModalHeader, ModalBody, ModalFooter, Popover, PopoverHeader, PopoverBody, UncontrolledPopover } from 'reactstrap'
import { addAnswer, addAnswerApi, setActiveCourseLessonSection } from './store'

import useApi from '@src/api'

import '@styles/react/libs/flatpickr/flatpickr.scss'
import 'react-h5-audio-player/lib/styles.css'
import '@styles/base/pages/app-invoice.scss'
import '@styles/react/libs/react-select/_react-select.scss'
import { getClassCourses, openModal } from './coursesModal/store';
import ClassHomeworkBlock from './homeworkBlock';
import reactStringReplace from 'react-string-replace';
import ClassLearnedLessonsBlock from './learnedLessonsBlock';
import FillInTheGaps from '../exercises/FillInTheGaps';
import WordOrder from '../exercises/WordOrder';
import LabelThePictures from '../exercises/LabelThePictures';
import SortIntoColumns from '../exercises/SortIntoColumns';
import FillInTheGapsFromTheBox from '../exercises/FillInTheGapsFromTheBox';
import VoiceRecording from '../exercises/VoiceRecording';
import RoomLinkBlock from './roomLinkBlock';
import Wordlist from '../exercises/Wordlist';
import SortSentences from '../exercises/SortSentences';
import ImageSet from '../exercises/ImageSet';
import MatchTheWords from '../exercises/MatchTheWords';

export const escapedNewLineToLineBreakTag = (string) => {
  return string.split('\n').map((item, index) => {
    return (index === 0) ? item : [<br key={index} />, item]
  })
}

const PersonalLessonView = ({ store, lessonId, openIrregularVerbs, openVocabulary, openHomeworkModal, openLearnedLessonsModal, openExerciseCommentsModal }) => {
  // ** Store Vars
  const dispatch = useDispatch()
  const navigate = useNavigate()

  // ** Hooks
  const [isTranslateModalOpened, setTranslateModalOpened] = useState(false);
  const [isTranslationLoading, setTranslationLoading] = useState(false)
  const [selectionTranslate, setSelectionTranslate] = useState(null)
  const [translationText, setTranslationText] = useState(null)
  const [translationSelectedText, setTranslationSelectedText] = useState(null)
  const [translationErrorText, setTranslationErrorText] = useState(null)
  const [rangeRect, setRangeRect] = useState(null)
  const [popperElement, setPopperElement] = useState(null);
  const [selectedMatchTheWord, setSelectedMatchTheWord] = useState(null)
  const [wordOrderSelections, setWordOrderSelections] = useState({})
  const [translateOwnVariant, setTranslateOwnVariant] = useState('')
  const [isAddingToVocabulary, setIsAddingToVocabulary] = useState(false)
  const [isSelectedAddingToVocabulary, setIsSelectedAddingToVocabulary] = useState(false)
  const [sectionPosition, setSectionPoosition] = useState(1)
  const [translationAudio, setTranslationAudio] = useState(null)
  

  const popper = usePopper(rangeRect, popperElement);
  const { speak } = useSpeechSynthesis();

  useEffect(() => {
    if (!popper.state && translationSelectedText) {
      setTranslationSelectedText(null)
      setTranslateOwnVariant('')
    }
  }, [popper.state])

  useEffect(() => {
    if (store.class.courseLesson && store.selectedSection) {
      const selectedSectionForPosition = store
        .class
        .courseLesson
        .sections.find(section => section.id === store.selectedSection)

      if (selectedSectionForPosition) {
        setSectionPoosition(parseInt(selectedSectionForPosition.position) + 1)
      }
    }              
  }, [store.selectedSection])

  const playTranslationAudio = () => {
    if (translationAudio) {
      translationAudio.play()
    }
  }

  const translate = (e) => {
    const selection = window.getSelection()

    if (e && e.target && typeof e.target.className?.includes === 'function' && !e.target.className?.includes('add-to-vocabulary-btn') && !e.target.className?.includes('disable-translate') && selection && selection.focusNode && selection.focusNode.parentElement.closest(".translation-area") && !isSelectedAddingToVocabulary) {
      if (selection.toString().trim().length > 0 && !translationText) {
        selection.getRangeAt(0).expand('word')
        setRangeRect(selection.getRangeAt(0))
        setSelectionTranslate(selection)
        setTranslateModalOpened(true)
        setIsSelectedAddingToVocabulary(true)
        
        setTranslationErrorText(null)

        if (selection.toString().length > 100) {
          setTranslationErrorText('Довжина строки не повинна перевищувати 100 символів')
        } else if (selection.toString().length < 1) {
          setTranslationErrorText('Оберіть текст для перекладу')
        } else {
          setTranslationLoading(true)
          setTranslationSelectedText(selection.toString())

          useApi.translate(selection.toString()).then((response) => {
            setTranslationErrorText(null)
            setTranslationText(response.data.data.translation)
            setTranslationAudio(new Audio(response.data.data.signedUrl))
            setTranslationLoading(false)
            
          })
          .catch((err) => {
            setTranslationErrorText(err)
            
          })

          // axios
          //   .post(
          //     'https://translation.googleapis.com/language/translate/v2',
          //     {},
          //     {
          //       params: {
          //         q: selection.toString(),
          //         target: 'uk',
          //         key: 'AIzaSyAThtaFjcjjJoUetbVA7URXqlbCLZr7TD4'
          //       }
          //     }
          //   )
          //   .then((response) => {
          //     setTranslationErrorText(null)
          //     setTranslationText(response.data.data.translations[0].translatedText)
          //     setTranslationLoading(false)
              
          //   })
          //   .catch((err) => {
          //     setTranslationErrorText(err)
              
          //   })
        }
      } else {
        setRangeRect(null)
        setSelectionTranslate(null)
        setTranslateModalOpened(false)
        setTranslationErrorText(null)
        setTranslationText(null)
        setTranslationAudio(null)
        //setIsSelectedAddingToVocabulary(false)
      }
    }
  }

  const addToVocabulary = (word, translation, customTranslation, callback) => {
    useApi.studentVocabularyCreate({
      phrase: word,
      translation: translation,
      customTranslation: customTranslation || ''
    })
      .then((res) => {
        if (callback) {
          callback()
        }
        toast.success('Успішно додано до словника.', {
          duration: 5000
        })
      })
      .catch(e => {
        console.error(e)
        toast.error('Сталась помилка. Спробуйте ще раз.', {
          duration: 5000
        })
      })
  }

  const addWordToVocabulary = () => {
    setIsAddingToVocabulary(true)

    addToVocabulary(translationSelectedText, translationText, translateOwnVariant, () => {
      setIsAddingToVocabulary(false)
      setIsSelectedAddingToVocabulary(false)
    })  
  }

  useEffect(() => {
    // Translation listener
    // document.addEventListener('selectionchange', translationSelection)
    document.addEventListener('ontouchend', translate)
    document.addEventListener('touchend', translate)
    document.addEventListener('mouseup', translate)

    return () => {
      // document.removeEventListener('selectionchange', translationSelection)
      document.removeEventListener('ontouchend', translate)
      document.removeEventListener('touchend', translate)
      document.removeEventListener('mouseup', translate)
    }
  }, []);

  const renderExerciseHidden = () => {
    return (
      <Fragment>
        <Row>
          <Alert color='primary'>
            <div className='alert-body'>
              Дану вправу приховано вчителем.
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

  const renderWordOrder = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <WordOrder 
        exercise={exercise}
        exerciseIndex={exerciseIndex}
        exerciseNativeIndex={exerciseNativeIndex}
        exerciseNativeArrayLength={exerciseNativeArrayLength}
        store={store}
        setAnswer={setAnswer}
        sectionPosition={sectionPosition}
        commentsButton={(
          <Row>
            <span className='d-block text-end mb-1'>
              <Button.Ripple className='btn-icon' outline onClick={() => openExerciseCommentsModal(exercise.id)}>
                <MessageSquare size={14} />
              </Button.Ripple>
            </span>
          </Row>
        )}
      />
    )
  }

  const renderLabelThePictures = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <LabelThePictures 
        exercise={exercise}
        exerciseIndex={exerciseIndex}
        exerciseNativeIndex={exerciseNativeIndex}
        exerciseNativeArrayLength={exerciseNativeArrayLength}
        store={store}
        setAnswer={setAnswer}
        sectionPosition={sectionPosition}
        commentsButton={(
          <Row>
            <span className='d-block text-end mb-1'>
              <Button.Ripple className='btn-icon' outline onClick={() => openExerciseCommentsModal(exercise.id)}>
                <MessageSquare size={14} />
              </Button.Ripple>
            </span>
          </Row>
        )}
      />
    )
  }

  const renderVoiceRecording = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <VoiceRecording 
        exercise={exercise}
        exerciseIndex={exerciseIndex}
        exerciseNativeIndex={exerciseNativeIndex}
        exerciseNativeArrayLength={exerciseNativeArrayLength}
        store={store}
        setAnswer={setAnswer}
        sectionPosition={sectionPosition}
        commentsButton={(
          <Row>
            <span className='d-block text-end mb-1'>
              <Button.Ripple className='btn-icon' outline onClick={() => openExerciseCommentsModal(exercise.id)}>
                <MessageSquare size={14} />
              </Button.Ripple>
            </span>
          </Row>
        )}
      />
    )
  }

  const renderSortIntoColums = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <SortIntoColumns
        exercise={exercise}
        exerciseIndex={exerciseIndex}
        exerciseNativeIndex={exerciseNativeIndex}
        exerciseNativeArrayLength={exerciseNativeArrayLength}
        store={store}
        setAnswer={setAnswer}
        sectionPosition={sectionPosition}
        commentsButton={(
          <Row>
            <span className='d-block text-end mb-1'>
              <Button.Ripple className='btn-icon' outline onClick={() => openExerciseCommentsModal(exercise.id)}>
                <MessageSquare size={14} />
              </Button.Ripple>
            </span>
          </Row>
        )}
      />
    )

    
  }

  const renderMatchTheWords = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <MatchTheWords
        exercise={exercise}
        exerciseIndex={exerciseIndex}
        exerciseNativeIndex={exerciseNativeIndex}
        exerciseNativeArrayLength={exerciseNativeArrayLength}
        store={store}
        setAnswer={setAnswer}
        sectionPosition={sectionPosition}
        commentsButton={(
          <Row>
            <span className='d-block text-end mb-1'>
              <Button.Ripple className='btn-icon' outline onClick={() => openExerciseCommentsModal(exercise.id)}>
                <MessageSquare size={14} />
              </Button.Ripple>
            </span>
          </Row>
        )}
      />
    )
  }

  const renderTest = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <Fragment>
        <Row>
            <span className='d-block text-end mb-1'>
              <Button.Ripple className='btn-icon' outline onClick={() => openExerciseCommentsModal(exercise.id)}>
                <MessageSquare size={14} />
              </Button.Ripple>
            </span>
          </Row>
        {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
          <span className='d-block text-start'>
            <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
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
                      let myAnswer = store.myAnswers[exercise.id] ? store.myAnswers[exercise.id].find(ma => ma.questionIndex === question.index && ma.answer === qa.index) : null
                      const isQuestionAnswerExist = store.myAnswers[exercise.id] ? store.myAnswers[exercise.id].find(ma => ma.questionIndex === question.index) : false

                      const isCorrect = myAnswer && qa.isCorrect
                      let color = ''

                      if (myAnswer) {
                        color = isCorrect ? 'form-check-success' : 'form-check-danger'
                      }

                      elem = (
                        <div className={`form-check ${color}`}>
                          <Input
                            type='radio'
                            value={qa.index}
                            onChange={answerTest(exercise, question.index, qa.index, isMultipleAnswers)}
                            disabled={!!isQuestionAnswerExist}
                            checked={!!myAnswer}
                          />
                          <Label className='form-check-label'>
                            {qa.answer}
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
            } else {
              //console.log(store.myAnswers[exercise.id] ? store.myAnswers[exercise.id].find(ma => ma.questionIndex === question.index) : null)

              return (
                <Fragment>
                  <span className='d-block text-start mt-2'>
                    <h5>{question.index+1}. {question.text}</h5>
                  </span>
                  {
                    question.answers.map((qa) => {
                      let elem = null
                      let myAnswer = store.myAnswers[exercise.id] ? store.myAnswers[exercise.id].find(ma => ma.questionIndex === question.index && ma.answer.includes(qa.index)) : null
                      const isQuestionAnswerExist = store.myAnswers[exercise.id] ? store.myAnswers[exercise.id].find(ma => ma.questionIndex === question.index) : false
                      const correctAnswersCount = question.answers.filter(it => it.isCorrect).length

                      const isCorrect = myAnswer && qa.isCorrect
                      let color = ''
                      let disabled = false

                      if (myAnswer || (isQuestionAnswerExist && Array.isArray(isQuestionAnswerExist.answer) && isQuestionAnswerExist.answer.length >= correctAnswersCount)) {
                        color = isCorrect ? 'form-check-success' : 'form-check-danger'
                      }

                      elem = (
                        <div className={`form-check form-check-inline ${color}`}>
                          <Input
                            type='checkbox'
                            value={qa.index}
                            onChange={answerTest(exercise, question.index, qa.index, isMultipleAnswers)}
                            disabled={(isQuestionAnswerExist && Array.isArray(isQuestionAnswerExist.answer) && isQuestionAnswerExist.answer.length >= correctAnswersCount) || isCorrect}
                            checked={!!myAnswer}
                          />
                          <Label className='form-check-label'>
                            {qa.answer}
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
        <Row>
            <span className='d-block text-end mb-1'>
              <Button.Ripple className='btn-icon' outline onClick={() => openExerciseCommentsModal(exercise.id)}>
                <MessageSquare size={14} />
              </Button.Ripple>
            </span>
          </Row>
        {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
          <span className='d-block text-start'>
            <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
          </span>
        )}
        
        
          <Row>
            {exercise.data.true_false.map((prediction, i) => {
              const userAnswer = store.myAnswers[exercise.id] ? store.myAnswers[exercise.id].find(ma => ma.index === prediction.index) : null
              let border = 'secondary'

              if (userAnswer) {
                if (userAnswer.state === userAnswer.answer) {
                  border = 'success'
                } else {
                  border = 'danger'
                }
              }

              return (
                <Fragment>
                  <span className='d-block text-start'>
                    <h5>{i+1}. {prediction.sentence}</h5>
                  </span>

                  <Row className='justify-content-around mt-1'>
                    <Col md={4}>
                      <Card
                        className={`bg-transparent justify-content-center ${userAnswer && userAnswer.answer === 1 ? 'border-' + border : 'border-secondary'} shadow-none`}
                        onClick={() => {
                          if (!userAnswer) {
                            setAnswer(exercise, {
                              answer: {
                                index: prediction.index,
                                state: prediction.state,
                                answer: 1
                              }
                            })
                          }
                        }}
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
                        className={`bg-transparent ${userAnswer && userAnswer.answer === 0 ? 'border-' + border : 'border-secondary'} shadow-none`}
                        onClick={() => {
                          if (!userAnswer) {
                            setAnswer(exercise, {
                              answer: {
                                index: prediction.index,
                                state: prediction.state,
                                answer: 0
                              }
                            })
                          }
                        }}  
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

  // const renderMatchTheWords = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
  //   let leftWords = exercise.data.match_the_words.map((word) => ({ index: word.index,  word: word.words.left }))
  //   let rightWords = exercise.data.match_the_words_random_right
  //   const correctAnswers = store.myAnswers[exercise.id] ? store.myAnswers[exercise.id].filter((answer) => answer.left.index === answer.right.index) : []

  //   leftWords = leftWords.filter(lw => {
  //     const isCorrect = correctAnswers.find(ca => ca.left.index === lw.index)

  //     return !isCorrect
  //   })

  //   rightWords = rightWords.filter(lw => {
  //     const isCorrect = correctAnswers.find(ca => ca.right.index === lw.index)

  //     return !isCorrect
  //   })

  //   return (
  //     <Fragment>
  //       <Row>
  //           <span className='d-block text-end mb-1'>
  //             <Button.Ripple className='btn-icon' outline onClick={() => openExerciseCommentsModal(exercise.id)}>
  //               <MessageSquare size={14} />
  //             </Button.Ripple>
  //           </span>
  //         </Row>
  //       {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
  //         <span className='d-block text-start'>
  //           <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
  //         </span>
  //       )}
        
  //         <Row>
  //           {correctAnswers.map((answer, i) => {
  //             let activeLeftColor = 'success'
  //             let activeRightColor = 'success'

  //             return (
  //               <Fragment>
  //                 <Col md={12} className='row' style={{alignItems: 'center'}}>
  //                   <Col md='6' xl='6'>
  //                     <Card className={`bg-transparent border-${activeLeftColor} shadow-none match-the-words-${exerciseNativeIndex}-${answer.left.index}-left`}>
  //                       <CardBody>
  //                         <CardTitle tag='h6'>{answer.left.word.word}</CardTitle>
  //                       </CardBody>
  //                     </Card>
  //                   </Col>
  //                   <Col md='6' xl='6'>
  //                     <Card className={`bg-transparent border-${activeRightColor} shadow-none match-the-words-${exerciseNativeIndex}-${answer.right.index}-right`}>
  //                       <CardBody>
  //                         <CardTitle tag='h6'>{answer.right.word.word}</CardTitle>
  //                       </CardBody>
  //                     </Card>
  //                   </Col>
  //                   <LineTo fromAnchor="right" delay="0"
  //                   borderColor='#28c76f'
  //                       toAnchor="left"
  //                       block="true"
  //                       orientation="h" from={`match-the-words-${exerciseNativeIndex}-${answer.left.index}-left`} to={`match-the-words-${exerciseNativeIndex}-${answer.right.index}-right`} />
  //                 </Col>
  //               </Fragment>
  //             )
  //           })}
  //           {leftWords.map((word, i) => {
  //             const onClickLeft = answerMatchTheWords(exercise, word.index)
  //             const onClickRight = answerMatchTheWords(exercise, rightWords[i].index)

  //             let activeLeftColor = 'secondary'
  //             let activeRightColor = 'secondary'

  //             if (selectedMatchTheWord) {
  //               if (selectedMatchTheWord.index === word.index) {
  //                 if (selectedMatchTheWord.type === 'left') {
  //                   activeLeftColor = 'info'
  //                 } else {
  //                   activeRightColor = 'info'
  //                 }
  //               }
  //             }

  //             return (
  //               <Fragment>
  //                 <Col md={12} className='row' style={{alignItems: 'center'}}>
  //                   <Col md='6' xl='6'>
  //                     <Card className={`bg-transparent border-${activeLeftColor} shadow-none match-the-words-${exerciseNativeIndex}-${word.index}-left`}>
  //                       <CardBody
  //                         onClick={() => {
  //                           onClickLeft('left', word)
  //                         }}
  //                       >
  //                         <CardTitle tag='h6'>{word.word}</CardTitle>
  //                       </CardBody>
  //                     </Card>
  //                   </Col>
  //                   <Col md='6' xl='6'>
  //                     <Card className={`bg-transparent border-${activeRightColor} shadow-none match-the-words-${exerciseNativeIndex}-${word.index}-right`}>
  //                       <CardBody
  //                         onClick={() => {
  //                           onClickRight('right', rightWords[i])
  //                         }}
  //                       >
  //                         <CardTitle tag='h6'>{rightWords[i].word}</CardTitle>
  //                       </CardBody>
  //                     </Card>
  //                   </Col>
  //                 </Col>
  //               </Fragment>
  //             )
  //           })}
  //         </Row>
          
  //         <div className='divider'>
  //           <div className='divider-text'>
            
  //           </div>
  //         </div>
        
  //     </Fragment>
  //   )
  // }

  const renderImageSet = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <ImageSet
        exercise={exercise}
        exerciseIndex={exerciseIndex}
        exerciseNativeIndex={exerciseNativeIndex}
        exerciseNativeArrayLength={exerciseNativeArrayLength}
        sectionPosition={sectionPosition}
        commentsButton={(
          <Row>
            <span className='d-block text-end mb-1'>
              <Button.Ripple className='btn-icon' outline onClick={() => openExerciseCommentsModal(exercise.id)}>
                <MessageSquare size={14} />
              </Button.Ripple>
            </span>
          </Row>
        )}
      />
    )
  }

  const renderWordlist = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <Wordlist
        exercise={exercise}
        exerciseIndex={exerciseIndex}
        exerciseNativeIndex={exerciseNativeIndex}
        exerciseNativeArrayLength={exerciseNativeArrayLength}
        store={store}
        answerFillInGaps={answerFillInGaps}
        sectionPosition={sectionPosition}
        addToVocabulary={addToVocabulary}
        commentsButton={(
          <Row>
            <span className='d-block text-end mb-1'>
              <Button.Ripple className='btn-icon' outline onClick={() => openExerciseCommentsModal(exercise.id)}>
                <MessageSquare size={14} />
              </Button.Ripple>
            </span>
          </Row>
        )}
      />
    )
  }

  const renderSortSentences = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <SortSentences
        exercise={exercise}
        exerciseIndex={exerciseIndex}
        exerciseNativeIndex={exerciseNativeIndex}
        exerciseNativeArrayLength={exerciseNativeArrayLength}
        store={store}
        setAnswer={setAnswer}
        sectionPosition={sectionPosition}
        commentsButton={(
          <Row>
            <span className='d-block text-end mb-1'>
              <Button.Ripple className='btn-icon' outline onClick={() => openExerciseCommentsModal(exercise.id)}>
                <MessageSquare size={14} />
              </Button.Ripple>
            </span>
          </Row>
        )}
      />
    )
  }

  const renderFillInGaps = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <FillInTheGaps
        exercise={exercise}
        exerciseIndex={exerciseIndex}
        exerciseNativeIndex={exerciseNativeIndex}
        exerciseNativeArrayLength={exerciseNativeArrayLength}
        store={store}
        answerFillInGaps={answerFillInGaps}
        sectionPosition={sectionPosition}
        commentsButton={(
          <Row>
            <span className='d-block text-end mb-1'>
              <Button.Ripple className='btn-icon' outline onClick={() => openExerciseCommentsModal(exercise.id)}>
                <MessageSquare size={14} />
              </Button.Ripple>
            </span>
          </Row>
        )}
      />
    )


    // return (
    //   <Fragment>
    //     {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
    //       <span className='d-block text-start'>
    //         <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
    //       </span>
    //     )}
        
    //     <Row style={{
    //       lineHeight: '30px',
    //       textAlign: 'justify'
    //     }}>
    //       {
    //         exercise.data.fill_in_gaps.sentences.map((sentence, sentenceIndex) => {
    //           let currentPosition = -1;

    //           return (
    //             <p style={{ lineHeight: '40px' }}>
    //               { parse(
    //                 sentence.text, 
    //                 { 
    //                   replace: (node) => {
    //                     if (node.type === 'text' && node.data.includes('$input')) {
                          

    //                       const elem = reactStringReplace(node.data, "$input", (match, i) => {
    //                         currentPosition ++
                            
    //                         const randKey = `fill-in-gaps-${exercise.id}-${sentenceIndex}-${currentPosition}`
                      
    //                         const answers = store.myAnswers[exercise.id] ? store.myAnswers[exercise.id].filter(answer => answer.position === currentPosition && answer.sentenceIndex === sentenceIndex) : []
    //                         let lastAnswerValue = null
    //                         let isDisabled = false
    //                         let valid = undefined
    //                         let invalid = undefined
                      
    //                         if (answers) {
    //                           if (answers.length > 0) {
    //                             lastAnswerValue = answers[answers.length-1]
    //                           }
                      
    //                           if (answers.length > 2) {
    //                             isDisabled = true
    //                           }
    //                         }
                      
    //                         const correctAnswer = sentence.words.find(sw => sw.position === currentPosition)
                      
    //                         if (lastAnswerValue) {
    //                           if (correctAnswer.words[0].toLowerCase().trim() === '' || correctAnswer.words[0].toLowerCase().trim() === ' ') {
    //                             valid = undefined
    //                             invalid = undefined
    //                           } else {
    //                             let cleanCorrectAnswer = correctAnswer.words[0].toLowerCase().replace('  ', ' ').trim().toLowerCase().replace('`', "'")
    //                             let cleanLastAnswer = lastAnswerValue.answer.toLowerCase().replace('  ', ' ').trim().toLowerCase().replace('`', "'")
                      
    //                             if (cleanCorrectAnswer[cleanCorrectAnswer.length-1] === ".") {
    //                               cleanCorrectAnswer = cleanCorrectAnswer.slice(0,-1).trim();
    //                             }
                      
    //                             if (cleanLastAnswer[cleanLastAnswer.length-1] === ".") {
    //                               cleanLastAnswer = cleanLastAnswer.slice(0,-1).trim();
    //                             }
                      
    //                             if (cleanCorrectAnswer[cleanCorrectAnswer.length-1] === "?") {
    //                               cleanCorrectAnswer = cleanCorrectAnswer.slice(0,-1).trim();
    //                             }
                      
    //                             if (cleanLastAnswer[cleanLastAnswer.length-1] === "?") {
    //                               cleanLastAnswer = cleanLastAnswer.slice(0,-1).trim();
    //                             }
                      
    //                             if (cleanCorrectAnswer[cleanCorrectAnswer.length-1] === "!") {
    //                               cleanCorrectAnswer = cleanCorrectAnswer.slice(0,-1).trim();
    //                             }
                      
    //                             if (cleanLastAnswer[cleanLastAnswer.length-1] === "!") {
    //                               cleanLastAnswer = cleanLastAnswer.slice(0,-1).trim();
    //                             }
                      
    //                             if (cleanLastAnswer === cleanCorrectAnswer) {
    //                               valid = true
    //                             } else {
    //                               invalid = true
    //                             }
    //                           }
    //                         }
                      
    //                         return (
    //                           <>
    //                             {
    //                               isDisabled ? (
    //                                 <Input
    //                                   type='text'
    //                                   size={'sm'}
    //                                   className="disable-translate"
    //                                   valid={true}
    //                                   invalid={false}
    //                                   disabled={isDisabled}
    //                                   value={correctAnswer ? correctAnswer.words[0] : ''}
    //                                   style={{
    //                                     width: 100,
    //                                     display: 'inline-block',
    //                                     marginLeft: 8,
    //                                     marginRight: 8,
    //                                     //width: `${lastAnswerValue ? lastAnswerValue.answer.length + 'ch' : '100px' }`
    //                                   }}
    //                                   id={randKey}
    //                                   onBlur={answerFillInGaps(exercise, sentenceIndex, currentPosition)}
    //                                 />
    //                               ) : (
    //                                 <Input
    //                                   type='text'
    //                                   size={'sm'}
    //                                   valid={valid}
    //                                   invalid={invalid}
    //                                   isDisabled={isDisabled}
    //                                   className="disable-translate"
    //                                   defaultValue={lastAnswerValue ? lastAnswerValue.answer : ''}
    //                                   style={{
    //                                     width: 100,
    //                                     display: 'inline-block',
    //                                     marginLeft: 8,
    //                                     marginRight: 8,
    //                                     //width: `${lastAnswerValue ? lastAnswerValue.answer.length + 'ch' : '100px' }`
    //                                   }}
    //                                   id={randKey}
    //                                   onBlur={answerFillInGaps(exercise, sentenceIndex, currentPosition)}
    //                                 />
    //                               )
    //                             }
                                
    //                             <span id={`${randKey}-answers`}>
    //                               <Eye size={14} />
    //                             </span>{' '}
    //                             <UncontrolledPopover trigger={"hover"} placement='top' target={`${randKey}-answers`}>
    //                               <PopoverHeader>Історія відповідей</PopoverHeader>
    //                               <PopoverBody>
    //                                 <ListGroup>
    //                                 {answers && answers.length > 0 && answers.map((answer) => {
    //                                   let cleanCorrectAnswer = correctAnswer.words[0].toLowerCase().replace('  ', ' ').trim().toLowerCase().replace('`', "'")
    //                                   let cleanLastAnswer = answer.answer.toLowerCase().replace('  ', ' ').trim().toLowerCase().replace('`', "'")
                
    //                                   if (cleanCorrectAnswer[cleanCorrectAnswer.length-1] === ".") {
    //                                     cleanCorrectAnswer = cleanCorrectAnswer.slice(0,-1).trim();
    //                                   }
                
    //                                   if (cleanLastAnswer[cleanLastAnswer.length-1] === ".") {
    //                                     cleanLastAnswer = cleanLastAnswer.slice(0,-1).trim();
    //                                   }
                
    //                                   if (cleanCorrectAnswer[cleanCorrectAnswer.length-1] === "?") {
    //                                     cleanCorrectAnswer = cleanCorrectAnswer.slice(0,-1).trim();
    //                                   }
                
    //                                   if (cleanLastAnswer[cleanLastAnswer.length-1] === "?") {
    //                                     cleanLastAnswer = cleanLastAnswer.slice(0,-1).trim();
    //                                   }
                
    //                                   if (cleanCorrectAnswer[cleanCorrectAnswer.length-1] === "!") {
    //                                     cleanCorrectAnswer = cleanCorrectAnswer.slice(0,-1).trim();
    //                                   }
                
    //                                   if (cleanLastAnswer[cleanLastAnswer.length-1] === "!") {
    //                                     cleanLastAnswer = cleanLastAnswer.slice(0,-1).trim();
    //                                   }
                
    //                                   const isCorrect = cleanLastAnswer === cleanCorrectAnswer


    //                                   if (isCorrect) {
    //                                     return (
    //                                       <ListGroupItem color='success'>
    //                                         {answer.answer}
    //                                       </ListGroupItem>
    //                                     )
    //                                   } else {
    //                                     return (
    //                                       <ListGroupItem color='danger'>
    //                                         {answer.answer}
    //                                       </ListGroupItem>
    //                                     )
    //                                   }
    //                                 })}
    //                                 {!answers || answers.length < 1 && (<p>Відповідей не додано</p>)}
    //                                 </ListGroup>

    //                               </PopoverBody>
    //                             </UncontrolledPopover>
    //                           </>
    //                         );
    //                       })

    //                       console.log(elem)

    //                       return <span>{elem.map(el => (<span>{el}</span>))}</span>
    //                     }

    //                     return node
    //                   }
    //                 }
    //                 )
    //               }
    //             </p>
    //           )
    //         })
    //       }
    //     </Row>
          
    //     <div className='divider'>
    //       <div className='divider-text'></div>
    //     </div>
        
    //   </Fragment>
    // )
  }

  const renderFillInGapsFromBox = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <FillInTheGapsFromTheBox
        exercise={exercise}
        exerciseIndex={exerciseIndex}
        exerciseNativeIndex={exerciseNativeIndex}
        exerciseNativeArrayLength={exerciseNativeArrayLength}
        store={store}
        sectionPosition={sectionPosition}
        answerFillInGapsFromBox={setAnswer}
        commentsButton={(
          <Row>
            <span className='d-block text-end mb-1'>
              <Button.Ripple className='btn-icon' outline onClick={() => openExerciseCommentsModal(exercise.id)}>
                <MessageSquare size={14} />
              </Button.Ripple>
            </span>
          </Row>
        )}
      />
    )
  }

  const renderChooseCorrectOption = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <Fragment>
        <Row>
                            <span className='d-block text-end mb-1'>
                              <Button.Ripple className='btn-icon' outline onClick={() => openExerciseCommentsModal(exercise.id)}>
                                <MessageSquare size={14} />
                              </Button.Ripple>
                            </span>
                          </Row>
        {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                              <span className='d-block text-start'>
                                <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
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
                            
                            const answers = store.myAnswers[exercise.id] ? store.myAnswers[exercise.id].filter(answer => answer.position === currentPosition && answer.sentenceIndex === sentenceIndex) : []
                            let lastAnswerValue = null
                            let isDisabled = false
                            let borderColor = '#ededed'

                            const correctAnswer = Array.from(sentence.words.find(w => w.position === currentPosition).words).find(w => w.isCurrect)

                            if (answers) {
                              if (answers.length > 0) {
                                lastAnswerValue = answers[answers.length-1]
                              }

                              if (answers.length > 2) {
                                isDisabled = true
                              }
                            }

                            if (lastAnswerValue && correctAnswer) {
                              if (correctAnswer.word.trim().toLowerCase() === lastAnswerValue.answer.trim().toLowerCase()) {
                                borderColor = 'green !important;'
                              } else {
                                borderColor = 'red !important;'
                              }
                            }

                            let value = lastAnswerValue ? randOptions.find((ro) => ro.value === lastAnswerValue.answer) : null

                            if (isDisabled && correctAnswer && correctAnswer.word.trim().toLowerCase() !== lastAnswerValue.answer.trim().toLowerCase()) {
                              value = randOptions.find((ro) => ro.value === correctAnswer.word)
                              borderColor = 'green !important;'
                            }
                      
                            return (
                              <>
                                <Select
                                  id={randKey}
                                  isClearable={false}
                                  isSearchable={false}
                                  isDisabled={isDisabled}
                                  menuPlacement='auto'
                                  className='react-select--inline'
                                  classNamePrefix='select'
                                  options={randOptions}
                                  placeholder={''}
                                  value={value}
                                  theme={selectThemeColors}
                                  inputProps={{ autoComplete: 'off', autoCorrect: 'off', spellCheck: 'off' }}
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
                                  onChange={answerChooseCorrectOption(exercise, sentenceIndex, currentPosition)}
                                />
                                <span id={`${randKey}-answers`} style={{ marginRight: 10 }}>
                                  <Eye size={14} />
                                </span>
                              
                                <UncontrolledPopover trigger={"hover"} placement='top' target={`${randKey}-answers`}>
                                  <PopoverHeader>Історія відповідей</PopoverHeader>
                                  <PopoverBody>
                                    <ListGroup>
                                    {answers && answers.length > 0 && answers.map((answer) => {
                                      const isCorrect = correctAnswer && correctAnswer.word ? correctAnswer.word.trim().toLowerCase() === answer.answer.trim().toLowerCase() : false

                                      if (isCorrect) {
                                        return (
                                          <ListGroupItem color='success'>
                                            {randOptions.find(ro => ro.value === answer.answer)?.label}
                                          </ListGroupItem>
                                        )
                                      } else {
                                        return (
                                          <ListGroupItem color='danger'>
                                            {randOptions.find(ro => ro.value === answer.answer)?.label}
                                          </ListGroupItem>
                                        )
                                      }
                                    })}
                                    {!answers || answers.length < 1 && (<p>Відповідей не додано</p>)}
                                    </ListGroup>

                                  </PopoverBody>
                                </UncontrolledPopover>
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

  const answerTest = (exercise, questionIndex, answerIndex, isMultiple) => {
    return (e) => {
      if (e.target.checked) {
        setAnswer(exercise, {
          isMultiple,
          answer: {
            questionIndex,
            answer: answerIndex
          }
        })
      }
    }
  }

  const answerFillInGapsFromBox = (exercise, position, answer) => {
    return (e) => {
      setAnswer(exercise, {
        answer: {
          position,
          answer: e.value
        }
      })
    }
  }

  const answerFillInGaps = (exercise, sentenceIndex, position) => {
    return (e) => {
      if (e.target.value !== '') {
        setAnswer(exercise, {
          answer: {
            position,
            sentenceIndex,
            answer: e.target.value
          }
        })
      }
    }
  }

  const answerChooseCorrectOption = (exercise, sentenceIndex, position) => {
    return (e) => {
      setAnswer(exercise, {
        answer: {
          position,
          sentenceIndex,
          answer: e.value
        }
      })
    }
  }

  const answerMatchTheWords = (exercise, index) => {
    return (type, word) => {
      if (!selectedMatchTheWord) {
        setSelectedMatchTheWord({
          index, type, word
        })
      } else {
        if (type !== selectedMatchTheWord.type) {
          setAnswer(exercise, {
            answer: {
              left: selectedMatchTheWord.type === 'left' ? selectedMatchTheWord : { index, type, word },
              right: selectedMatchTheWord.type === 'right' ? selectedMatchTheWord : { index, type, word },
            }
          })
        }

        setSelectedMatchTheWord(null)
      }
    }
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

      case 'test':
        payload.isMultipleAnswers = true

        if (data.isMultiple) {
          payload.isMultipleTest = true
          payload.answer = data.answer
        } else {
          payload.answer = data.answer
        }
      break;

      case 'sort_sentences':
        payload.isMultipleAnswers = true
        payload.answer = data.answer
      break;

      case 'voice_recording':
        payload.isMultipleAnswers = false
        payload.answer = data.answer
      break;
    }

    dispatch(addAnswer(payload))
    dispatch(addAnswerApi({
      classId: store.class.id,
      exerciseId: exercise.id,
      isMultipleAnswers: payload.isMultipleAnswers,
      answer: payload.answer
    }))
    WS.getConnection().emit('class:newUserAnswer', {
      classId: store.class.id,
      exerciseId: exercise.id,
      isMultipleAnswers: payload.isMultipleAnswers,
      answer: payload.answer
    })
  }

  let initAudio = (phrase) => {
    const SpeechRecognition =  window.SpeechRecognition || window.webkitSpeechRecognition;   
    let recognition = new SpeechRecognition();
    const utterThis = new SpeechSynthesisUtterance(phrase);
    utterThis.voice = window.speechSynthesis.getVoices().find(voice => voice.lang === 'en-US');
    // utterThis.volume = 1;
    // utterThis.rate = 1;
    // utterThis.pitch = {sectionPosition}.3;
    utterThis.addEventListener("error", (event) => {
      console.error(
        `An error has occurred with the speech synthesis: ${event}`,
      );
    });

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterThis);
  };

  const renderTeacherInfo = () => {
    let content = null
    
    if (store.class && store.class.teacher) {
      const status = store.usersOnline.includes(store.class.teacher.id) ? 'online' : 'offline';
      content = (
        <Card className='invoice-preview-card' >
          <CardBody>
            <div className='d-flex justify-content-left align-items-center'>
              {
                store.class.teacher.avatar ? (
                  <Avatar className='me-1' img={store.class.teacher.avatar.originalUrl} width='32' height='32' status={status} />
                ) : (
                  <Avatar
                    initials
                    className='me-1'
                    color={'light-primary'}
                    content={`${store.class.teacher.firstName} ${store.class.teacher.lastName}`} status={status}
                  />
                )
              }
              <div className='d-flex flex-column'>
                <span className='fw-bolder'>{store.class.teacher.firstName} {store.class.teacher.lastName}</span>
                <small className='text-truncate text-muted mb-0'>{store.class.teacher.email}</small>
              </div>
            </div>
          </CardBody>
        </Card>
      )
    }

    return content
  }

  let exerciseIndex = 0;

  return (
    <Fragment>
      <div className='invoice-add-wrapper'>
        <Row className='invoice-add'>
          <Col xl={8} md={8} sm={12}>
            <Fragment>
              { renderTeacherInfo() }
              <Card className='invoice-preview-card' >
                  {
                    isTranslateModalOpened && (
                      <div id="translate-popover-el" ref={setPopperElement} style={{...popper.styles.popper, zIndex: 1000, width: '300px'}} {...popper.attributes.popper}>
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
                                      //e.preventDefault()
                                          playTranslationAudio()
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
                                  <Col sm='12' className='mt-1'>
                                    <Label>
                                      Свій варіант:
                                    </Label>
                                    <Input
                                      name='ownVariant'
                                      type='text'
                                      value={translateOwnVariant}
                                      defaultValue={''}
                                      onChange={(e) => {
                                        setTranslateOwnVariant(e.target.value)
                                      }}
                                    />
                                      <Button
                                        className='mt-1 add-to-vocabulary-btn'
                                        onClick={(e) => {
                                          e.preventDefault()
                                          setIsSelectedAddingToVocabulary(true)
                                          addWordToVocabulary()
                                        }}
                                        disabled={isAddingToVocabulary}
                                      >
                                        Додати в словник
                                      </Button>
                                    </Col>
                                
                                </CardBody>
                              )}
                            </Fragment>
                          ) }
                          
                        </Card>
                      </div>
                    )
                  }
                <CardBody className='invoice-padding translation-area'>
                  
                                
                  { 
                    store
                    .class
                    .courseLesson &&

                    store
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
                    if (exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.type !== 'notify' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '') {
                      exerciseIndex++;
                    }
                    
                    if (exercise.type === 'image') {
                      if (
                        store.lesesonSettings && 
                        store.lesesonSettings.find((ls) => 
                          parseInt(ls.classId) === parseInt(store.class.id) &&
                          parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                          parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                          ls.key === 'hidden' && 
                          parseInt(ls.value) === 1
                        )
                      ) {
                        return renderExerciseHidden()
                      }

                      return (
                        <Fragment>
                          <Row>
                            <span className='d-block text-end mb-1'>
                              <Button.Ripple className='btn-icon' outline onClick={() => openExerciseCommentsModal(exercise.id)}>
                                <MessageSquare size={14} />
                              </Button.Ripple>
                            </span>
                          </Row>
                          <Row>
                          {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                              <span className='d-block text-start'>
                                <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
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
                      if (
                        store.lesesonSettings && 
                        store.lesesonSettings.find((ls) => 
                          parseInt(ls.classId) === parseInt(store.class.id) &&
                          parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                          parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                          ls.key === 'hidden' && 
                          parseInt(ls.value) === 1
                        )
                      ) {
                        return renderExerciseHidden()
                      }

                      return (
                        <Fragment>
                          <Row>
                            <span className='d-block text-end mb-1'>
                              <Button.Ripple className='btn-icon' outline onClick={() => openExerciseCommentsModal(exercise.id)}>
                                <MessageSquare size={14} />
                              </Button.Ripple>
                            </span>
                          </Row>
                          {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                              <span className='d-block text-start'>
                                <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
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
                      if (
                        store.lesesonSettings && 
                        store.lesesonSettings.find((ls) => 
                          parseInt(ls.classId) === parseInt(store.class.id) &&
                          parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                          parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                          ls.key === 'hidden' && 
                          parseInt(ls.value) === 1
                        )
                      ) {
                        return renderExerciseHidden()
                      }

                      return (
                        <Fragment>
                          <Row>
                            <span className='d-block text-end mb-1'>
                              <Button.Ripple className='btn-icon' outline onClick={() => openExerciseCommentsModal(exercise.id)}>
                                <MessageSquare size={14} />
                              </Button.Ripple>
                            </span>
                          </Row>
                          {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                              <span className='d-block text-start'>
                                <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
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
                      if (
                        store.lesesonSettings && 
                        store.lesesonSettings.find((ls) => 
                          parseInt(ls.classId) === parseInt(store.class.id) &&
                          parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                          parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                          ls.key === 'hidden' && 
                          parseInt(ls.value) === 1
                        )
                      ) {
                        return renderExerciseHidden()
                      }

                      return (
                        <Fragment>
                          <Row>
                            <span className='d-block text-end mb-1'>
                              <Button.Ripple className='btn-icon' outline onClick={() => openExerciseCommentsModal(exercise.id)}>
                                <MessageSquare size={14} />
                              </Button.Ripple>
                            </span>
                          </Row>
                          {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                              <span className='d-block text-start'>
                                <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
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
                      if (
                        store.lesesonSettings && 
                        store.lesesonSettings.find((ls) => 
                          parseInt(ls.classId) === parseInt(store.class.id) &&
                          parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                          parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                          ls.key === 'hidden' && 
                          parseInt(ls.value) === 1
                        )
                      ) {
                        return renderExerciseHidden()
                      }

                      return (
                        <Fragment>
                          <Row>
                            <span className='d-block text-end mb-1'>
                              <Button.Ripple className='btn-icon' outline onClick={() => openExerciseCommentsModal(exercise.id)}>
                                <MessageSquare size={14} />
                              </Button.Ripple>
                            </span>
                          </Row>
                          {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                              <span className='d-block text-start'>
                                <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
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
                      if (
                        store.lesesonSettings && 
                        store.lesesonSettings.find((ls) => 
                          parseInt(ls.classId) === parseInt(store.class.id) &&
                          parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                          parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                          ls.key === 'hidden' && 
                          parseInt(ls.value) === 1
                        )
                      ) {
                        return renderExerciseHidden()
                      }

                      return (
                        <Fragment>
                          <Row>
                            <span className='d-block text-end mb-1'>
                              <Button.Ripple className='btn-icon' outline onClick={() => openExerciseCommentsModal(exercise.id)}>
                                <MessageSquare size={14} />
                              </Button.Ripple>
                            </span>
                          </Row>
                          {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                              <span className='d-block text-start'>
                                <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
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
                      if (
                        store.lesesonSettings && 
                        store.lesesonSettings.find((ls) => 
                          parseInt(ls.classId) === parseInt(store.class.id) &&
                          parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                          parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                          ls.key === 'hidden' && 
                          parseInt(ls.value) === 1
                        )
                      ) {
                        return renderExerciseHidden()
                      }

                      return (
                        <Fragment>
                          <Row>
                            <span className='d-block text-end mb-1'>
                              <Button.Ripple className='btn-icon' outline onClick={() => openExerciseCommentsModal(exercise.id)}>
                                <MessageSquare size={14} />
                              </Button.Ripple>
                            </span>
                          </Row>
                          {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                              <span className='d-block text-start'>
                                <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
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
                      if (
                        store.lesesonSettings && 
                        store.lesesonSettings.find((ls) => 
                          parseInt(ls.classId) === parseInt(store.class.id) &&
                          parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                          parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                          ls.key === 'hidden' && 
                          parseInt(ls.value) === 1
                        )
                      ) {
                        return renderExerciseHidden()
                      }

                      return (
                        <Fragment>
                          <Row>
                            <span className='d-block text-end mb-1'>
                              <Button.Ripple className='btn-icon' outline onClick={() => openExerciseCommentsModal(exercise.id)}>
                                <MessageSquare size={14} />
                              </Button.Ripple>
                            </span>
                          </Row>
                          {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                              <span className='d-block text-start'>
                                <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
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

                    if (exercise.type === 'streamable') {
                      if (
                        store.lesesonSettings && 
                        store.lesesonSettings.find((ls) => 
                          parseInt(ls.classId) === parseInt(store.class.id) &&
                          parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                          parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                          ls.key === 'hidden' && 
                          parseInt(ls.value) === 1
                        )
                      ) {
                        return renderExerciseHidden()
                      }

                      return (
                        <Fragment>
                          <Row>
                            <span className='d-block text-end mb-1'>
                              <Button.Ripple className='btn-icon' outline onClick={() => openExerciseCommentsModal(exercise.id)}>
                                <MessageSquare size={14} />
                              </Button.Ripple>
                            </span>
                          </Row>
                          {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                              <span className='d-block text-start'>
                                <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                              </span>
                            )}
                         
                          <Row>
                            <iframe width="768" height="432" src={exercise.data.streamable.url} frameBorder="0" scrolling="no" allowFullScreen></iframe>
                            
                            <div className='divider'>
                              <div className='divider-text'>
                              
                              </div>
                            </div>
                          </Row>
                        </Fragment>
                      )
                    }

                    if (exercise.type === 'audio') {
                      if (
                        store.lesesonSettings && 
                        store.lesesonSettings.find((ls) => 
                          parseInt(ls.classId) === parseInt(store.class.id) &&
                          parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                          parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                          ls.key === 'hidden' && 
                          parseInt(ls.value) === 1
                        )
                      ) {
                        return renderExerciseHidden()
                      }

                      return (
                        <Fragment>
                          <Row>
                            <span className='d-block text-end mb-1'>
                              <Button.Ripple className='btn-icon' outline onClick={() => openExerciseCommentsModal(exercise.id)}>
                                <MessageSquare size={14} />
                              </Button.Ripple>
                            </span>
                          </Row>
                          {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                              <span className='d-block text-start'>
                                <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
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

                          {
                            store.lesesonSettings && 
                            store.lesesonSettings.find((ls) => 
                              parseInt(ls.classId) === parseInt(store.class.id) &&
                              parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                              parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                              ls.key === 'audioScriptVisible' && 
                              parseInt(ls.value) === 1) &&
                              exercise.data.audio.script &&
                              exercise.data.audio.script.trim() !== '' &&
                              exercise.data.audio.script.trim() !== '<p></p>' &&
                              (
                                <div className='d-flex p-1 border'>
                                  <span>
                                    {exercise.data.audio.script && parse(exercise.data.audio.script)}
                                  </span>
                                </div>
                              )
                          }

                          <div className='divider'>
                            <div className='divider-text'>
                            
                            </div>
                          </div>
                        </Row>
                        </Fragment>
                        
                      )
                    }

                    if (exercise.type === 'external_link') {
                      if (
                        store.lesesonSettings && 
                        store.lesesonSettings.find((ls) => 
                          parseInt(ls.classId) === parseInt(store.class.id) &&
                          parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                          parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                          ls.key === 'hidden' && 
                          parseInt(ls.value) === 1
                        )
                      ) {
                        return renderExerciseHidden()
                      }

                      return (
                        <Fragment>
                          <Row>
                            <span className='d-block text-end mb-1'>
                              <Button.Ripple className='btn-icon' outline onClick={() => openExerciseCommentsModal(exercise.id)}>
                                <MessageSquare size={14} />
                              </Button.Ripple>
                            </span>
                          </Row>
                          {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                              <span className='d-block text-start'>
                                <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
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
                      if (
                        store.lesesonSettings && 
                        store.lesesonSettings.find((ls) => 
                          parseInt(ls.classId) === parseInt(store.class.id) &&
                          parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                          parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                          ls.key === 'hidden' && 
                          parseInt(ls.value) === 1
                        )
                      ) {
                        return renderExerciseHidden()
                      }

                      if (
                        store.lesesonSettings && 
                        store.lesesonSettings.find((ls) => 
                          parseInt(ls.classId) === parseInt(store.class.id) &&
                          parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                          parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                          ls.key === 'notifyVisiblle' && 
                          parseInt(ls.value) === 1)
                      ) {
                        return (
                          <Fragment>
                            <Row>
                            <span className='d-block text-end mb-1'>
                              <Button.Ripple className='btn-icon' outline onClick={() => openExerciseCommentsModal(exercise.id)}>
                                <MessageSquare size={14} />
                              </Button.Ripple>
                            </span>
                          </Row>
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

                      return null
                    }

                    if (exercise.type === 'article') {
                      if (
                        store.lesesonSettings && 
                        store.lesesonSettings.find((ls) => 
                          parseInt(ls.classId) === parseInt(store.class.id) &&
                          parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                          parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                          ls.key === 'hidden' && 
                          parseInt(ls.value) === 1
                        )
                      ) {
                        return renderExerciseHidden()
                      }

                      if (exercise.data.article.type === 'article') {
                        return (
                          <Fragment>
                            <Row>
                            <span className='d-block text-end mb-1'>
                              <Button.Ripple className='btn-icon' outline onClick={() => openExerciseCommentsModal(exercise.id)}>
                                <MessageSquare size={14} />
                              </Button.Ripple>
                            </span>
                          </Row>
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
                                  <span style={{ textAlign: 'left', alignContent: 'flex-start', whiteSpace: "pre-wrap" }}>
                                  { parse(exercise.data.article.text) }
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
                            <Row>
                            <span className='d-block text-end mb-1'>
                              <Button.Ripple className='btn-icon' outline onClick={() => openExerciseCommentsModal(exercise.id)}>
                                <MessageSquare size={14} />
                              </Button.Ripple>
                            </span>
                          </Row>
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
                                  <span style={{ textAlign: 'left', alignContent: 'flex-start', whiteSpace: "pre-wrap" }}>
                                  { parse(exercise.data.article.text) }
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
                            <Row>
                            <span className='d-block text-end mb-1'>
                              <Button.Ripple className='btn-icon' outline onClick={() => openExerciseCommentsModal(exercise.id)}>
                                <MessageSquare size={14} />
                              </Button.Ripple>
                            </span>
                          </Row>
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
                              <Label className='form-label' for='articleText'>
                                Напишіть текст:
                              </Label>
                              <Input
                                type='textarea'
                                id='articleText'
                                className='disable-translate'
                                rows='5'
                                placeholder='Введіть текст статті'
                                defaultValue={store.myAnswers[exercise.id] ? store.myAnswers[exercise.id] : '' }
                                onBlur={(e) => {
                                  setAnswer(exercise, {
                                    answer: e.target.value
                                  })
                                }}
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
                      if (
                        store.lesesonSettings && 
                        store.lesesonSettings.find((ls) => 
                          parseInt(ls.classId) === parseInt(store.class.id) &&
                          parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                          parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                          ls.key === 'hidden' && 
                          parseInt(ls.value) === 1
                        )
                      ) {
                        return renderExerciseHidden()
                      }

                      return (
                        <Fragment>
                          <Row>
                            <span className='d-block text-end mb-1'>
                              <Button.Ripple className='btn-icon' outline onClick={() => openExerciseCommentsModal(exercise.id)}>
                                <MessageSquare size={14} />
                              </Button.Ripple>
                            </span>
                          </Row>
                          {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
                              <span className='d-block text-start'>
                                <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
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
                      if (
                        store.lesesonSettings && 
                        store.lesesonSettings.find((ls) => 
                          parseInt(ls.classId) === parseInt(store.class.id) &&
                          parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                          parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                          ls.key === 'hidden' && 
                          parseInt(ls.value) === 1
                        )
                      ) {
                        return renderExerciseHidden()
                      }

                      return renderFillInGapsFromBox(exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArray.length)
                    }

                    if (exercise.type === 'fill_in_gaps') {
                      if (
                        store.lesesonSettings && 
                        store.lesesonSettings.find((ls) => 
                          parseInt(ls.classId) === parseInt(store.class.id) &&
                          parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                          parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                          ls.key === 'hidden' && 
                          parseInt(ls.value) === 1
                        )
                      ) {
                        return renderExerciseHidden()
                      }

                     return renderFillInGaps(exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArray.length)
                    }

                    if (exercise.type === 'wordlist') {
                      if (
                        store.lesesonSettings && 
                        store.lesesonSettings.find((ls) => 
                          parseInt(ls.classId) === parseInt(store.class.id) &&
                          parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                          parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                          ls.key === 'hidden' && 
                          parseInt(ls.value) === 1
                        )
                      ) {
                        return renderExerciseHidden()
                      }

                     return renderWordlist(exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArray.length)
                    }

                    if (exercise.type === 'image_set') {
                      if (
                        store.lesesonSettings && 
                        store.lesesonSettings.find((ls) => 
                          parseInt(ls.classId) === parseInt(store.class.id) &&
                          parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                          parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                          ls.key === 'hidden' && 
                          parseInt(ls.value) === 1
                        )
                      ) {
                        return renderExerciseHidden()
                      }

                     return renderImageSet(exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArray.length)
                    }

                    if (exercise.type === 'choose_correct_option') {
                      if (
                        store.lesesonSettings && 
                        store.lesesonSettings.find((ls) => 
                          parseInt(ls.classId) === parseInt(store.class.id) &&
                          parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                          parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                          ls.key === 'hidden' && 
                          parseInt(ls.value) === 1
                        )
                      ) {
                        return renderExerciseHidden()
                      }

                      return renderChooseCorrectOption(exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArray.length)
                    }

                    if (exercise.type === 'match_the_words') {
                      if (
                        store.lesesonSettings && 
                        store.lesesonSettings.find((ls) => 
                          parseInt(ls.classId) === parseInt(store.class.id) &&
                          parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                          parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                          ls.key === 'hidden' && 
                          parseInt(ls.value) === 1
                        )
                      ) {
                        return renderExerciseHidden()
                      }

                      return renderMatchTheWords(exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArray.length)
                    }

                    if (exercise.type === 'true_false') {
                      if (
                        store.lesesonSettings && 
                        store.lesesonSettings.find((ls) => 
                          parseInt(ls.classId) === parseInt(store.class.id) &&
                          parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                          parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                          ls.key === 'hidden' && 
                          parseInt(ls.value) === 1
                        )
                      ) {
                        return renderExerciseHidden()
                      }

                      return renderTrueFalse(exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArray.length)
                    }

                    if (exercise.type === 'test') {
                      if (
                        store.lesesonSettings && 
                        store.lesesonSettings.find((ls) => 
                          parseInt(ls.classId) === parseInt(store.class.id) &&
                          parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                          parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                          ls.key === 'hidden' && 
                          parseInt(ls.value) === 1
                        )
                      ) {
                        return renderExerciseHidden()
                      }

                      return renderTest(exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArray.length)
                    }

                    if (exercise.type === 'word_order') {
                      if (
                        store.lesesonSettings && 
                        store.lesesonSettings.find((ls) => 
                          parseInt(ls.classId) === parseInt(store.class.id) &&
                          parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                          parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                          ls.key === 'hidden' && 
                          parseInt(ls.value) === 1
                        )
                      ) {
                        return renderExerciseHidden()
                      }

                      return renderWordOrder(exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArray.length)
                    }

                    if (exercise.type === 'sort_into_columns') {
                      if (
                        store.lesesonSettings && 
                        store.lesesonSettings.find((ls) => 
                          parseInt(ls.classId) === parseInt(store.class.id) &&
                          parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                          parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                          ls.key === 'hidden' && 
                          parseInt(ls.value) === 1
                        )
                      ) {
                        return renderExerciseHidden()
                      }

                      return renderSortIntoColums(exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArray.length)
                    }

                    

                    if (exercise.type === 'label_the_pictures') {
                      if (
                        store.lesesonSettings && 
                        store.lesesonSettings.find((ls) => 
                          parseInt(ls.classId) === parseInt(store.class.id) &&
                          parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                          parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                          ls.key === 'hidden' && 
                          parseInt(ls.value) === 1
                        )
                      ) {
                        return renderExerciseHidden()
                      }

                      return renderLabelThePictures(exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArray.length)
                    }

                    if (exercise.type === 'voice_recording') {
                      if (
                        store.lesesonSettings && 
                        store.lesesonSettings.find((ls) => 
                          parseInt(ls.classId) === parseInt(store.class.id) &&
                          parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                          parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                          ls.key === 'hidden' && 
                          parseInt(ls.value) === 1
                        )
                      ) {
                        return renderExerciseHidden()
                      }
                      
                      return renderVoiceRecording(exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArray.length)
                    }


                    if (exercise.type === 'sort_sentences') {
                      if (
                        store.lesesonSettings && 
                        store.lesesonSettings.find((ls) => 
                          parseInt(ls.classId) === parseInt(store.class.id) &&
                          parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                          parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                          ls.key === 'hidden' && 
                          parseInt(ls.value) === 1
                        )
                      ) {
                        return renderExerciseHidden()
                      }
                      
                      return renderSortSentences(exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArray.length)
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
                    { store
                      .class
                      .courseLesson && store.class.courseLesson.sections.filter(section => !section.isHomework).map((section) => (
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
                  
                    <ListGroupItem className='d-flex justify-content-between align-items-center'>
                      
                        <Button onClick={() => {
                          dispatch(openModal())
                          dispatch(getClassCourses(store.class.id))
                        }}>Мої курси</Button>
                      
                    </ListGroupItem>

                    { lessonId && (
                      <ListGroupItem className='d-flex justify-content-between align-items-center'>
                      
                        <Button onClick={() => {
                          navigate(`/classes/${store.class.id}`)
                        }}>Повернутись до закріпленого уроку</Button>
                        
                      </ListGroupItem>
                    ) }


                    
                </ListGroup>
              </CardBody>
            </Card>
            
          </Fragment>
            <RoomLinkBlock store={store} />
            <ClassLearnedLessonsBlock classId={store.class ? store.class.id : null} openLearnedLessonsModal={openLearnedLessonsModal}/>
            <ClassHomeworkBlock classId={store.class ? store.class.id : null} openHomeworkModal={openHomeworkModal}/>
          </Col>
        </Row>
      </div>
      <div class="class-irregular-verbs-button-open d-block">
        <div className="">
          <Button className="btn-icon" color='primary' id='vocabularyOpenButton' onClick={openVocabulary}>
            <Book size={16}/>
          </Button>
          <UncontrolledTooltip placement='left' target='vocabularyOpenButton'>
            Словник
          </UncontrolledTooltip>
        </div>
        <div className="mt-1">
          <Button className="btn-icon" color='primary' id='irregularVerbsOpenButton' onClick={openIrregularVerbs}>
            <FileText size={16}/>
          </Button>
          <UncontrolledTooltip placement='left' target='irregularVerbsOpenButton'>
            Неправильні дієслова
          </UncontrolledTooltip>
        </div>
      </div>

    </Fragment>
  )
  
}
export default PersonalLessonView
