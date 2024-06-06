// ** React Imports
import React, { Fragment, useEffect, useRef, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import * as uuid from 'uuid'
import toast from 'react-hot-toast'
import LineTo, { SteppedLineTo } from 'react-lineto';
import parse from 'html-react-parser'
import axios from 'axios';
import Avatar from '@components/avatar'

// ** Store & Actions
import { useSelector, useDispatch } from 'react-redux'
import {  Book, Eye, FileText, Mic, Play, Unlock, Lock, EyeOff, MoreVertical } from 'react-feather'

import Spinner from '@src/@core/components/spinner/Loading-spinner'
import useApi from '@src/api'

import Select, {components} from 'react-select'

import ReactPlayer from 'react-player'

import { selectThemeColors } from '@utils'

// ** Reactstrap Imports
import { 
  Row, 
  Col, 
  Alert, 
  Button, 
  Card, 
  CardBody, 
  Input, 
  ListGroup, 
  ListGroupItem, 
  Badge, 
  Label, 
  UncontrolledTooltip, 
  CardTitle, 
  UncontrolledPopover, 
  PopoverHeader, 
  PopoverBody, 
  CardHeader,
  UncontrolledButtonDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
} from 'reactstrap'

import CardAction from '@components/card-actions'

import { addAnswerApi, addTeacherAnswer, changeClassExerciseSetting, clearExerciseAnswers, createHomework, detachCourseLesson, endPersonalLesson, setActiveCourseLessonSection, setSelectedGroupUser } from './store'

import '@styles/react/libs/flatpickr/flatpickr.scss'
import 'react-h5-audio-player/lib/styles.css'
import '@styles/base/pages/app-invoice.scss'
import '@styles/react/libs/react-select/_react-select.scss'
import { openModal, closeModal, getClassCourses } from './coursesModal/store';
import { usePopper } from 'react-popper';
import { useSpeechSynthesis } from 'react-speech-kit';
import ClassHomeworkBlock from './homeworkBlock';
import WS from '../../../../@core/ws';
import ClassLearnedLessonsBlock from './learnedLessonsBlock';
import reactStringReplace from 'react-string-replace';

export const escapedNewLineToLineBreakTag = (string) => {
  return string.split('\n').map((item, index) => {
    return (index === 0) ? item : [<br key={index} />, item]
  })
}

const GroupLessonView = ({ store, openIrregularVerbs, openVocabulary, openHomeworkModal, openLearnedLessonsModal }) => {
  // ** Store Vars
  const dispatch = useDispatch()

  console.log(store.selectedGroupUser, store.userAnswers)

  const [homeworkExercises, setHomeworkExercises] = useState([])

  const [isTranslateModalOpened, setTranslateModalOpened] = useState(false);
  const [isTranslationLoading, setTranslationLoading] = useState(false)
  const [selectionTranslate, setSelectionTranslate] = useState(null)
  const [translationText, setTranslationText] = useState(null)
  const [translationSelectedText, setTranslationSelectedText] = useState(null)
  const [translationErrorText, setTranslationErrorText] = useState(null)
  const [rangeRect, setRangeRect] = useState(null)
  const [popperElement, setPopperElement] = useState(null);
  const [translateOwnVariant, setTranslateOwnVariant] = useState('')
  const [isAddingToVocabulary, setIsAddingToVocabulary] = useState(false)
  const [isSelectedAddingToVocabulary, setIsSelectedAddingToVocabulary] = useState(false)
  const [sectionPosition, setSectionPoosition] = useState(1)
  const [selectedMatchTheWord, setSelectedMatchTheWord] = useState(null)
  const [wordOrderSelections, setWordOrderSelections] = useState({})

  // ** Hooks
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

  const addHomeWork = () => {
    dispatch(createHomework({
      classId: store.class.id,
      exercises: homeworkExercises,
      callback: () => {
        setHomeworkExercises([])
      }
    }))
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

      case 'test':
        payload.isMultipleAnswers = true
        payload.answer = data.answer
      break;
    }

    dispatch(addTeacherAnswer(payload))
    dispatch(addAnswerApi({
      classId: store.class.id,
      exerciseId: exercise.id,
      isMultipleAnswers: payload.isMultipleAnswers,
      answer: payload.answer
    }))
    WS.getConnection().emit('class:newTeacherAnswer', {
      classId: store.class.id,
      exerciseId: exercise.id,
      isMultipleAnswers: payload.isMultipleAnswers,
      answer: payload.answer
    })
  }

  const answerTest = (exercise, questionIndex, answerIndex) => {
    return (e) => {
      if (e.target.checked) {
        setAnswer(exercise, {
          answer: {
            questionIndex,
            answer: answerIndex
          }
        })
      }
    }
  }

  const answerFillInGapsFromBox = (exercise, position) => {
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

  const translate = (e) => {
    const selection = window.getSelection()

    if (e && e.target && typeof e.target.className?.includes === 'function' && !e.target.className?.includes('add-to-vocabulary-btn') && selection && selection.focusNode && selection.focusNode.parentElement.closest(".translation-area") && !isSelectedAddingToVocabulary) {
      if (selection.toString().trim().length > 0 && !translationText) {
        selection.getRangeAt(0).expand('word')
        setRangeRect(selection.getRangeAt(0))
        setSelectionTranslate(selection)
        setTranslateModalOpened(true)
        setIsSelectedAddingToVocabulary(true)
        
        setTranslationErrorText(null)

        if (selection.toString().length > 100) {
          setTranslationErrorText('Довжина строки не повинна перевищувати 100 символів')
        } else {
          setTranslationLoading(true)
          setTranslationSelectedText(selection.toString())
          axios
            .post(
              'https://translation.googleapis.com/language/translate/v2',
              {},
              {
                params: {
                  q: selection.toString(),
                  target: 'uk',
                  key: 'AIzaSyCkMaa9v68gKSKylvX4qthZPNy7cOLIKh4'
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
              
            })
        }
      } else {
        setRangeRect(null)
        setSelectionTranslate(null)
        setTranslateModalOpened(false)
        setTranslationErrorText(null)
        setTranslationText(null)
        //setIsSelectedAddingToVocabulary(false)
      }
    }
  }

  const addWordToVocabulary = () => {
    setIsAddingToVocabulary(true)

    useApi.teacherVocabularyCreate({
      phrase: translationSelectedText,
      translation: translationText,
      customTranslation: translateOwnVariant
    })
      .then((res) => {
        setIsAddingToVocabulary(false)
        setIsSelectedAddingToVocabulary(false)
        toast.success('Успішно додано до словника.', {
          duration: 5000
        })
      })
      .catch(e => {
        console.error(e)
        setIsAddingToVocabulary(false)
        setIsSelectedAddingToVocabulary(false)
        toast.error('Сталась помилка. Спробуйте ще раз.', {
          duration: 5000
        })
      })
      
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

  const GroupUserComponent = ({ data, ...props }) => {
    return (
      <components.Option {...props}>
        <div className='d-flex flex-wrap align-items-center'>
          { data.avatar ? 
            (<Avatar className='my-0 me-1' size='sm' img={data.avatar.originalUrl} />) :
            (<Avatar className='my-0 me-1' size='sm' initials content={`${data.firstName} ${data.lastName}`} />)
          }
          <div>{`${data.firstName} ${data.lastName}`}</div>
        </div>
      </components.Option>
    )
  }

  const selectGroupUserRender = () => {
    let selectedGroupUser = store.class.group.groupUsers.find(gu => parseInt(gu.userId) === parseInt(store.selectedGroupUser))
    
    if (selectedGroupUser) {
      selectedGroupUser = {
        ...selectedGroupUser.user,
        label: `${selectedGroupUser.user.firstName} ${selectedGroupUser.user.lastName}`,
        value: `${selectedGroupUser.user.id}`
      }
    }
    
    return (
      <Row>
        <Col xs={12}>
          <Label className='form-label' for='username'>
            Оберіть студента
          </Label>
          <Select
            isSearchable={false}
            className='react-select'
            classNamePrefix='select'
            value={selectedGroupUser}
            onChange={(v) => { dispatch(setSelectedGroupUser(v.id)) }}
            theme={selectThemeColors}
            options={
              store.class.group.groupUsers.map((groupUser) => ({
                ...groupUser.user,
                label: `${groupUser.user.firstName} ${groupUser.user.lastName}`,
                value: `${groupUser.user.id}`
              }))
            }
            components={{
              Option: GroupUserComponent
            }}
          />
        </Col>
      </Row>
    )
  }

  const renderExerciseHeader = (exercise, exerciseIndex) => {
    let content = null

    if (homeworkExercises.length > 0) {
      
      content = (
        <Input
          type='checkbox' 
          checked={homeworkExercises.includes(exercise.id)}
          onChange={(e) => {
            if (e.target.checked) {
              setHomeworkExercises([
                ...homeworkExercises,
                ...[exercise.id]
              ])
            } else {
              setHomeworkExercises(homeworkExercises.filter(he => he !== exercise.id))
            }
          }}
        />
      )
    } else {
      if (exercise.type === 'audio') {
        content = (
          <UncontrolledButtonDropdown className='dropdown-icon-wrapper'>
            <DropdownToggle color='primary' className='btn-sm' outline caret={true}>
              <MoreVertical size={16} />
            </DropdownToggle>
            <DropdownMenu>
              {
                store.lesesonSettings && 
                store.lesesonSettings.find((ls) => 
                  parseInt(ls.classId) === parseInt(store.class.id) &&
                  parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                  parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                  ls.key === 'audioScriptVisible' && 
                  parseInt(ls.value) === 1
                ) ? (
                  <DropdownItem tag='a' onClick={() => dispatch(changeClassExerciseSetting({
                    lessonId: store.class.courseLesson.id,
                    exerciseId: exercise.id,
                    params: {
                      key: 'audioScriptVisible',
                      value: 0
                    }
                    
                  }))}>Приховати скрипт</DropdownItem>
                ) : (
                  <DropdownItem tag='a' onClick={() => dispatch(changeClassExerciseSetting({
                    lessonId: store.class.courseLesson.id,
                    exerciseId: exercise.id,
                    params: {
                      key: 'audioScriptVisible',
                      value: 1
                    }
                  }))}>Відкрити скрипт</DropdownItem>
                )
              }
              {
                store.lesesonSettings && 
                store.lesesonSettings.find((ls) => 
                  parseInt(ls.classId) === parseInt(store.class.id) &&
                  parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                  parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                  ls.key === 'hidden' && 
                  parseInt(ls.value) === 1
                ) ? (
                  <DropdownItem tag='a' onClick={() => {
                    dispatch(changeClassExerciseSetting({
                      lessonId: store.class.courseLesson.id,
                      exerciseId: exercise.id,
                      params: {
                        key: 'hidden',
                        value: 0
                      }
                    }))
                  }}>
                    Показати вправу 
                  </DropdownItem>
                ) : (
                  <DropdownItem tag='a' onClick={() => {
                    dispatch(changeClassExerciseSetting({
                      lessonId: store.class.courseLesson.id,
                      exerciseId: exercise.id,
                      params: {
                        key: 'hidden',
                        value: 1
                      }
                    }))
                    
                  }}>
                    Приховати вправу 
                  </DropdownItem>
                )
              }
              <DropdownItem tag='a' onClick={() => {
                dispatch(clearExerciseAnswers({
                  lessonId: store.class.courseLesson.id,
                  exerciseId: exercise.id,
                  params: {
                    userId: store.class.student.id
                  }
                }))
                
              }}>
                Скинути відповіді 
              </DropdownItem>
              <DropdownItem tag='a' onClick={() => {
                setHomeworkExercises([
                  ...homeworkExercises,
                  ...[exercise.id]
                ])
              }}>
                Додати до домашньої роботи
              </DropdownItem>
              
            </DropdownMenu>
          </UncontrolledButtonDropdown> 
        )
      } else if (exercise.type === 'notify') {
        content = (
          <UncontrolledButtonDropdown className='dropdown-icon-wrapper'>
            <DropdownToggle color='primary' className='btn-sm' outline caret={true}>
              <MoreVertical size={16} />
            </DropdownToggle>
            <DropdownMenu>
              {
                store.lesesonSettings && 
                store.lesesonSettings.find((ls) => 
                  parseInt(ls.classId) === parseInt(store.class.id) &&
                  parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                  parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                  ls.key === 'notifyVisiblle' && 
                  parseInt(ls.value) === 1
                ) ? (
                  <DropdownItem tag='a' onClick={() => {
                    dispatch(changeClassExerciseSetting({
                      lessonId: store.class.courseLesson.id,
                      exerciseId: exercise.id,
                      params: {
                        key: 'notifyVisiblle',
                        value: 0
                      }
                    }))
                    
                  }}>
                    Приховати підказку 
                  </DropdownItem>
                  
                ) : (
                  <DropdownItem tag='a' onClick={() => {
                    dispatch(changeClassExerciseSetting({
                      lessonId: store.class.courseLesson.id,
                      exerciseId: exercise.id,
                      params: {
                        key: 'notifyVisiblle',
                        value: 1
                      }
                    }))
                    
                  }}>
                    Показати підказку 
                  </DropdownItem>
                )
              }
              {
                store.lesesonSettings && 
                store.lesesonSettings.find((ls) => 
                  parseInt(ls.classId) === parseInt(store.class.id) &&
                  parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                  parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                  ls.key === 'hidden' && 
                  parseInt(ls.value) === 1
                ) ? (
                  <DropdownItem tag='a' onClick={() => {
                    dispatch(changeClassExerciseSetting({
                      lessonId: store.class.courseLesson.id,
                      exerciseId: exercise.id,
                      params: {
                        key: 'hidden',
                        value: 0
                      }
                    }))
                  }}>
                    Показати вправу 
                  </DropdownItem>
                ) : (
                  <DropdownItem tag='a' onClick={() => {
                    dispatch(changeClassExerciseSetting({
                      lessonId: store.class.courseLesson.id,
                      exerciseId: exercise.id,
                      params: {
                        key: 'hidden',
                        value: 1
                      }
                    }))
                    
                  }}>
                    Приховати вправу 
                  </DropdownItem>
                )
              }
              
              <DropdownItem tag='a' onClick={() => {
                setHomeworkExercises([
                  ...homeworkExercises,
                  ...[exercise.id]
                ])
              }}>
                Додати до домашньої роботи
              </DropdownItem>
              
            </DropdownMenu>
          </UncontrolledButtonDropdown> 
        )
      } else {
        content = (
          <UncontrolledButtonDropdown className='dropdown-icon-wrapper'>
            <DropdownToggle color='primary' className='btn-sm' outline caret={true}>
              <MoreVertical size={16} />
            </DropdownToggle>
            <DropdownMenu>
            {
                store.lesesonSettings && 
                store.lesesonSettings.find((ls) => 
                  parseInt(ls.classId) === parseInt(store.class.id) &&
                  parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                  parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                  ls.key === 'hidden' && 
                  parseInt(ls.value) === 1
                ) ? (
  
                  <DropdownItem tag='a' onClick={() => {
                    dispatch(changeClassExerciseSetting({
                      lessonId: store.class.courseLesson.id,
                      exerciseId: exercise.id,
                      params: {
                        key: 'hidden',
                        value: 0
                      }
                    }))
                  }}>
                    Показати вправу 
                  </DropdownItem>
                ) : (
                  <DropdownItem tag='a' onClick={() => {
                    dispatch(changeClassExerciseSetting({
                      lessonId: store.class.courseLesson.id,
                      exerciseId: exercise.id,
                      params: {
                        key: 'hidden',
                        value: 1
                      }
                    }))
                    
                  }}>
                    Приховати вправу 
                  </DropdownItem>
                )
              }
              <DropdownItem tag='a' onClick={() => {
                dispatch(clearExerciseAnswers({
                  lessonId: store.class.courseLesson.id,
                  exerciseId: exercise.id,
                  params: {
                    userId: store.class.student.id
                  }
                }))
                
              }}>
                Скинути відповіді 
              </DropdownItem>
              <DropdownItem tag='a' onClick={() => {
                setHomeworkExercises([
                  ...homeworkExercises,
                  ...[exercise.id]
                ])
              }}>
                Додати до домашньої роботи
              </DropdownItem>
              
            </DropdownMenu>
          </UncontrolledButtonDropdown> 
        )
      }
    }

    return (
      <Fragment>
        <Row>
          <span className='d-block text-end mb-1'>
            { content }
          </span>
        </Row>
        <Row>
          {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
            <span className='d-block text-start'>
              <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
            </span>
          )}
        </Row>
        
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
        {selectGroupUserRender()}
        <Row className='mt-1'>
          { renderExerciseHeader(exercise, exerciseIndex)}
        </Row>
        {
          propositions.map((proposition, propositionIndex) => {
            const randKey = `word-order-${exercise.id}-${propositionIndex}`
            
            const myAnswers = store.userAnswers[exercise.id] ? store.userAnswers[exercise.id].filter(ma => ma.propositionIndex === propositionIndex) : []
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
                            isDisabled={false}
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
                            onChange={(e) => {
                              if (isOneOptionSetted) {
                                const isThisOptionSetted = isOneOptionSetted.find(
                                  settedOption => settedOption.propositionIndex === propositionIndex && settedOption.wordPosition === wordPosition
                                )

                                if (isThisOptionSetted) {
                                  const newValues = isOneOptionSetted.map((settedOption) => {
                                    if (settedOption.propositionIndex === propositionIndex && settedOption.wordPosition === wordPosition) {
                                      settedOption.answer = e.value
                                    }
  
                                    return settedOption
                                  })
  
                                  const newWordOrderSelections = Object.assign({}, wordOrderSelections, {
                                    [exercise.id]: newValues
                                  })
  
                                  setWordOrderSelections(newWordOrderSelections)
                                } else {
                                  const newValues = Array.from(isOneOptionSetted)
                                  newValues.push({
                                    propositionIndex,
                                    wordPosition,
                                    answer: e.value
                                  })

                                  const newWordOrderSelections = Object.assign({}, wordOrderSelections, {
                                    [exercise.id]: newValues
                                  })
  
                                  setWordOrderSelections(newWordOrderSelections)
                                }
                              } else {
                                const newWordOrderSelections = Object.assign({}, wordOrderSelections, {
                                  [exercise.id]: [{
                                    propositionIndex,
                                    wordPosition,
                                    answer: e.value
                                  }]
                                })

                                setWordOrderSelections(newWordOrderSelections)
                              }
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
                      <span id={`${randKey}-answers`} style={{ marginLeft: 10, marginTop: 20, position: 'absolute' }}>
                        <Eye size={14} />
                    </span>
                    <UncontrolledPopover trigger={"hover"} placement='top' target={`${randKey}-answers`}>
                      <PopoverHeader>Історія відповідей</PopoverHeader>
                      <PopoverBody>
                        <ListGroup>
                        {myAnswers && myAnswers.length > 0 && myAnswers.map((answer) => {
                          let isCorrect = true

                          answer.answers.forEach((a, ai) => {
                            if (answer.answers.length !== proposition.words.length || a.answer !== proposition.words[ai]) {
                              isCorrect = false 
                            }
                          })

                          if (isCorrect) {
                            return (
                              <ListGroupItem color='success'>
                                {proposition.words.join(' ')}
                              </ListGroupItem>
                            )
                          } else {
                            return (
                              <ListGroupItem color='danger'>
                                {answer.answers.map(a => a.answer).join(' ')}
                              </ListGroupItem>
                            )
                          }
                        })}
                        {!myAnswers || myAnswers.length < 1 && (<p>Відповідей не додано</p>)}
                        </ListGroup>

                      </PopoverBody>
                    </UncontrolledPopover>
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
        {selectGroupUserRender()}
        <Row className='mt-1'>
                            { renderExerciseHeader(exercise, exerciseIndex)}
                          </Row>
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
                      let myAnswer = store.userAnswers[exercise.id] ? store.userAnswers[exercise.id].find(ma => ma.questionIndex === question.index && ma.answer === qa.index) : null
                      const isQuestionAnswerExist = store.userAnswers[exercise.id] ? store.userAnswers[exercise.id].find(ma => ma.questionIndex === question.index) : false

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
                            onChange={answerTest(exercise, question.index, qa.index)}
                            disabled={!!isQuestionAnswerExist}
                            checked={!!myAnswer}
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
        {selectGroupUserRender()}
        <Row className='mt-1'>
                            { renderExerciseHeader(exercise, exerciseIndex)}
                          </Row>
        
          <Row>
            {exercise.data.true_false.map((prediction, i) => {
              const userAnswer = store.userAnswers[exercise.id] ? store.userAnswers[exercise.id].find(ma => ma.index === prediction.index) : null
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
                          setAnswer(exercise, {
                            answer: {
                              index: prediction.index,
                              state: prediction.state,
                              answer: 1
                            }
                          })
                        }}
                      >
                        <CardBody>
                          <CardTitle
                            className=""
                            tag='span'
                          >
                            ПРАВДА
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
                            НЕПРАВДА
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
    let rightWords = exercise.data.match_the_words_random_right
    const correctAnswers = store.userAnswers[exercise.id] ? store.userAnswers[exercise.id].filter((answer) => answer.left.index === answer.right.index) : []
    const userAnswers = store.userAnswers[exercise.id] ? store.userAnswers[exercise.id] : []

    leftWords = leftWords.filter(lw => {
      const isCorrect = correctAnswers.find(ca => ca.left.index === lw.index)

      return !isCorrect
    })

    rightWords = rightWords.filter(lw => {
      const isCorrect = correctAnswers.find(ca => ca.right.index === lw.index)

      return !isCorrect
    })
    return (
      <Fragment>
        {selectGroupUserRender()}
        <Row className='mt-1'>
                            { renderExerciseHeader(exercise, exerciseIndex)}
                          </Row>
          <Row>
            {correctAnswers.map((answer, i) => {
              let activeLeftColor = 'success'
              let activeRightColor = 'success'

              const randKey = `match-the-words-${exercise.id}-${exerciseNativeIndex}-${i}`

              return (
                <Fragment>
                  <Col md={12} className='row' style={{alignItems: 'center'}}>
                    <Col md='6' xl='6'>
                      <Card className={`bg-transparent border-${activeLeftColor} shadow-none match-the-words-${exerciseNativeIndex}-${answer.left.index}-left`}>
                        <CardHeader>
                          <span id={`${randKey}-success-answers`}>
                            <Eye size={14} />
                          </span>
                        </CardHeader>
                        <CardBody>
                          <CardTitle tag='h6'>{answer.left.word.word}</CardTitle>
                        </CardBody>
                        <UncontrolledPopover trigger={"hover"} placement='top' target={`${randKey}-success-answers`}>
                          <PopoverHeader>Історія відповідей</PopoverHeader>
                          <PopoverBody>
                            <ListGroup>
                            {userAnswers && userAnswers.filter(a => a.left.index === answer.left.word.index).length > 0 && userAnswers.filter(a => a.left.index === answer.left.word.index).map((answer) => {
                              const isCorrect = answer.left.index === answer.right.index

                              if (isCorrect) {
                                return (
                                  <ListGroupItem color='success'>
                                    {answer.right.word.word}
                                  </ListGroupItem>
                                )
                              } else {
                                return (
                                  <ListGroupItem color='danger'>
                                    {answer.right.word.word}
                                  </ListGroupItem>
                                )
                              }
                            })}
                            {!userAnswers || userAnswers.filter(a => a.left.index === answer.left.word.index).length < 1 && (<p>Відповідей не додано</p>)}
                            </ListGroup>

                          </PopoverBody>
                        </UncontrolledPopover>
                      </Card>
                    </Col>
                    <Col md='6' xl='6'>
                      <Card className={`bg-transparent border-${activeRightColor} shadow-none match-the-words-${exerciseNativeIndex}-${answer.right.index}-right`}>
                        <CardBody>
                          <CardTitle tag='h6'>{answer.right.word.word}</CardTitle>
                        </CardBody>
                      </Card>
                    </Col>
                    <LineTo fromAnchor="right" delay="0"
                    borderColor='#28c76f'
                        toAnchor="left"
                        block="true"
                        orientation="h" from={`match-the-words-${exerciseNativeIndex}-${answer.left.index}-left`} to={`match-the-words-${exerciseNativeIndex}-${answer.right.index}-right`} />
                  </Col>
                </Fragment>
              )
            })}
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
                        
                          
                        <UncontrolledPopover trigger={"hover"} placement='top' target={`${randKey}-answers`}>
                          <PopoverHeader>Історія відповідей</PopoverHeader>
                          <PopoverBody>
                            <ListGroup>
                            {userAnswers && userAnswers.filter(a => a.left.index === word.index).length > 0 && userAnswers.filter(a => a.left.index === word.index).map((answer) => {
                              const isCorrect = answer.left.index === answer.right.index

                              if (isCorrect) {
                                return (
                                  <ListGroupItem color='success'>
                                    {answer.right.word.word}
                                  </ListGroupItem>
                                )
                              } else {
                                return (
                                  <ListGroupItem color='danger'>
                                    {answer.right.word.word}
                                  </ListGroupItem>
                                )
                              }
                            })}
                            {!userAnswers || userAnswers.filter(a => a.left.index === word.index).length < 1 && (<p>Відповідей не додано</p>)}
                            </ListGroup>

                          </PopoverBody>
                        </UncontrolledPopover>
                        
                          
                    </Col>
                    <Col md='6' xl='6'>
                      <Card className={`bg-transparent border-${activeRightColor} shadow-none match-the-words-${exerciseNativeIndex}-${word.index}-right`}>
                        <CardBody
                          
                        >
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

  const renderFillInGaps = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <Fragment>
        {selectGroupUserRender()}
        <Row className='mt-1'>
          { renderExerciseHeader(exercise, exerciseIndex)}
        </Row>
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
                      
                            const answers = store.userAnswers[exercise.id] ? store.userAnswers[exercise.id].filter(answer => answer.position === currentPosition && answer.sentenceIndex === sentenceIndex) : []
                            let lastAnswerValue = null
                            let isDisabled = false
                            let valid = undefined
                            let invalid = undefined
                      
                            if (answers) {
                              if (answers.length > 0) {
                                lastAnswerValue = answers[answers.length-1]
                              }
                      
                              if (answers.length > 2) {
                                isDisabled = true
                              }
                            }
                      
                            const correctAnswer = sentence.words.find(sw => sw.position === currentPosition)
                      
                            if (lastAnswerValue) {
                              if (correctAnswer.words[0].toLowerCase().trim() === '' || correctAnswer.words[0].toLowerCase().trim() === ' ') {
                                valid = undefined
                                invalid = undefined
                              } else {
                                let cleanCorrectAnswer = correctAnswer.words[0].toLowerCase().replace('  ', ' ').trim().toLowerCase().replace('`', "'")
                                let cleanLastAnswer = lastAnswerValue.answer.toLowerCase().replace('  ', ' ').trim().toLowerCase().replace('`', "'")
                      
                                if (cleanCorrectAnswer[cleanCorrectAnswer.length-1] === ".") {
                                  cleanCorrectAnswer = cleanCorrectAnswer.slice(0,-1).trim();
                                }
                      
                                if (cleanLastAnswer[cleanLastAnswer.length-1] === ".") {
                                  cleanLastAnswer = cleanLastAnswer.slice(0,-1).trim();
                                }
                      
                                if (cleanCorrectAnswer[cleanCorrectAnswer.length-1] === "?") {
                                  cleanCorrectAnswer = cleanCorrectAnswer.slice(0,-1).trim();
                                }
                      
                                if (cleanLastAnswer[cleanLastAnswer.length-1] === "?") {
                                  cleanLastAnswer = cleanLastAnswer.slice(0,-1).trim();
                                }
                      
                                if (cleanCorrectAnswer[cleanCorrectAnswer.length-1] === "!") {
                                  cleanCorrectAnswer = cleanCorrectAnswer.slice(0,-1).trim();
                                }
                      
                                if (cleanLastAnswer[cleanLastAnswer.length-1] === "!") {
                                  cleanLastAnswer = cleanLastAnswer.slice(0,-1).trim();
                                }
                      
                                if (cleanLastAnswer === cleanCorrectAnswer) {
                                  valid = true
                                } else {
                                  invalid = true
                                }
                              }
                            }
                      
                            return (
                              <>
                                <Input
                                  type='text'
                                  size={'sm'}
                                  valid={valid}
                                  invalid={invalid}
                                  isDisabled={false}
                                  defaultValue={lastAnswerValue ? lastAnswerValue.answer : ''}
                                  style={{
                                    width: 100,
                                    display: 'inline-block',
                                    marginLeft: 8,
                                    marginRight: 8
                                  }}
                                  id={randKey}
                                  onBlur={answerFillInGaps(exercise, sentenceIndex, currentPosition)}
                                />
                                
                                <UncontrolledTooltip placement='top' target={randKey}>
                                  {
                                    sentence.words[currentPosition].hint !== '' ? 
                                    sentence.words[currentPosition].hint :
                                    sentence.words[currentPosition].words[0]
                                  }
                                </UncontrolledTooltip>
                                <span id={`${randKey}-answers`}>
                                  <Eye size={14} />
                                </span>{' '}
                                <UncontrolledPopover trigger={"hover"} placement='top' target={`${randKey}-answers`}>
                                  <PopoverHeader>Історія відповідей</PopoverHeader>
                                  <PopoverBody>
                                    <ListGroup>
                                    {answers && answers.length > 0 && answers.map((answer) => {
                                      let cleanCorrectAnswer = correctAnswer.words[0].toLowerCase().replace('  ', ' ').trim().toLowerCase().replace('`', "'")
                                      let cleanLastAnswer = answer.answer.toLowerCase().replace('  ', ' ').trim().toLowerCase().replace('`', "'")
                      
                                      if (cleanCorrectAnswer[cleanCorrectAnswer.length-1] === ".") {
                                        cleanCorrectAnswer = cleanCorrectAnswer.slice(0,-1).trim();
                                      }
                      
                                      if (cleanLastAnswer[cleanLastAnswer.length-1] === ".") {
                                        cleanLastAnswer = cleanLastAnswer.slice(0,-1).trim();
                                      }
                      
                                      if (cleanCorrectAnswer[cleanCorrectAnswer.length-1] === "?") {
                                        cleanCorrectAnswer = cleanCorrectAnswer.slice(0,-1).trim();
                                      }
                      
                                      if (cleanLastAnswer[cleanLastAnswer.length-1] === "?") {
                                        cleanLastAnswer = cleanLastAnswer.slice(0,-1).trim();
                                      }
                      
                                      if (cleanCorrectAnswer[cleanCorrectAnswer.length-1] === "!") {
                                        cleanCorrectAnswer = cleanCorrectAnswer.slice(0,-1).trim();
                                      }
                      
                                      if (cleanLastAnswer[cleanLastAnswer.length-1] === "!") {
                                        cleanLastAnswer = cleanLastAnswer.slice(0,-1).trim();
                                      }
                      
                                      const isCorrect = cleanLastAnswer === cleanCorrectAnswer
                      
                                      if (isCorrect) {
                                        return (
                                          <ListGroupItem color='success'>
                                            {answer.answer}
                                          </ListGroupItem>
                                        )
                                      } else {
                                        return (
                                          <ListGroupItem color='danger'>
                                            {answer.answer}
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

                          console.log(elem)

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
        {selectGroupUserRender()}
        <Row className='mt-1'>
          { renderExerciseHeader(exercise, exerciseIndex)}
        </Row>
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
                            
                            const answers = store.userAnswers[exercise.id] ? store.userAnswers[exercise.id].filter(answer => answer.position === currentPosition) : []
                            let lastAnswerValue = null
                            let isDisabled = false
                            let borderColor = '#ededed'

                            if (answers) {
                              if (answers.length > 0) {
                                lastAnswerValue = answers[answers.length-1]
                              }

                              if (answers.length > 2) {
                                isDisabled = true
                              }
                            }

                            if (lastAnswerValue) {
                              if (lastAnswerValue.position === lastAnswerValue.answer) {
                                borderColor = 'green !important;'
                              } else {
                                borderColor = 'red !important;'
                              }
                            }
                      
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
                                  value={lastAnswerValue ? randOptions.find((ro) => ro.value === lastAnswerValue.answer) : null}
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
                                  onChange={answerFillInGapsFromBox(exercise, currentPosition)}
                                />
                                <UncontrolledTooltip placement='top' target={randKey}>
                                  {
                                    randOptions.find((ro) => ro.value === currentPosition).label
                                  }
                                </UncontrolledTooltip>
                                <span id={`${randKey}-answers`} style={{ marginRight: 10 }}>
                                  <Eye size={14} />
                                </span>
                              
                                <UncontrolledPopover trigger={"hover"} placement='top' target={`${randKey}-answers`}>
                                  <PopoverHeader>Історія відповідей</PopoverHeader>
                                  <PopoverBody>
                                    <ListGroup>
                                    {answers && answers.length > 0 && answers.map((answer) => {
                                      const isCorrect = answer.position === answer.answer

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

  const renderChooseCorrectOption = (exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength) => {
    return (
      <Fragment>
        {selectGroupUserRender()}
        <Row className='mt-1'>
                            { renderExerciseHeader(exercise, exerciseIndex)}
                          </Row>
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
                            
                            const answers = store.userAnswers[exercise.id] ? store.userAnswers[exercise.id].filter(answer => answer.position === currentPosition && answer.sentenceIndex === sentenceIndex) : []
                            let lastAnswerValue = null
                            let isDisabled = false
                            let borderColor = '#ededed'

                            if (answers) {
                              if (answers.length > 0) {
                                lastAnswerValue = answers[answers.length-1]
                              }

                              if (answers.length > 2) {
                                isDisabled = true
                              }
                            }

                            const correctAnswer = Array.from(sentence.words.find(w => w.position === currentPosition).words).find(w => w.isCurrect)

                            if (lastAnswerValue && correctAnswer) {
                              if (correctAnswer.word.trim().toLowerCase() === lastAnswerValue.answer.trim().toLowerCase()) {
                                borderColor = 'green !important;'
                              } else {
                                borderColor = 'red !important;'
                              }
                            }
                      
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
                                  value={lastAnswerValue ? randOptions.find((ro) => ro.value === lastAnswerValue.answer) : null}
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
                                  onChange={answerChooseCorrectOption(exercise, sentenceIndex, currentPosition)}
                                />
                                <UncontrolledTooltip placement='top' target={randKey}>
                                  {
                                    sentence.words[currentPosition].words && sentence.words[currentPosition].words.find(w => w.isCurrect) ? 
                                    sentence.words[currentPosition].words.find(w => w.isCurrect).word : ''
                                  }
                                </UncontrolledTooltip>
                                <span id={`${randKey}-answers`} style={{ marginRight: 10 }}>
                                  <Eye size={14} />
                                </span>
                                {' '}
                                <UncontrolledPopover trigger={"hover"} placement='top' target={`${randKey}-answers`}>
                                  <PopoverHeader>Історія відповідей</PopoverHeader>
                                  <PopoverBody>
                                    <ListGroup>
                                    {answers && answers.length > 0 && answers.map((answer) => {
                                      const isCorrect = correctAnswer ? correctAnswer.word.trim().toLowerCase() === answer.answer.trim().toLowerCase() : false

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


  let exerciseIndex = 0;

  return (
    <Fragment>
      <div className='invoice-add-wrapper'>
        <Row className='invoice-add'>
          <Col xl={8} md={8} sm={12}>
            <Fragment>
              <Card className='invoice-preview-card'>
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
                                          initAudio(translationSelectedText)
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
                  { store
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

                    if (store.lesesonSettings && 
                      store.lesesonSettings.find((ls) => 
                        parseInt(ls.classId) === parseInt(store.class.id) &&
                        parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
                        parseInt(ls.exerciseId) === parseInt(exercise.id) &&
                        ls.key === 'hidden' && 
                        parseInt(ls.value) === 1
                    )) {
                      return (
                        <Fragment>
                          { renderExerciseHeader(exercise, exerciseIndex) }
                          <Row className="col-xs-1 text-center">
                            <h2>Вправу приховано</h2>
                          </Row>
                        </Fragment>
                      )
                    }

                    
                    
                    if (exercise.type === 'image') {
                      return (
                        <Fragment>
                          {selectGroupUserRender()}
                          <Row className='mt-1'>
                            { renderExerciseHeader(exercise, exerciseIndex)}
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
                          {selectGroupUserRender()}
                          <Row className='mt-1'>
                            { renderExerciseHeader(exercise, exerciseIndex)}
                          </Row>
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
                          {selectGroupUserRender()}
                          <Row className='mt-1'>
                            { renderExerciseHeader(exercise, exerciseIndex)}
                          </Row>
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
                          {selectGroupUserRender()}
                          <Row className='mt-1'>
                            { renderExerciseHeader(exercise, exerciseIndex)}
                          </Row>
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
                          {selectGroupUserRender()}
                          <Row className='mt-1'>
                            { renderExerciseHeader(exercise, exerciseIndex)}
                          </Row>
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
                          {selectGroupUserRender()}
                          <Row className='mt-1'>
                            { renderExerciseHeader(exercise, exerciseIndex)}
                          </Row>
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
                          {selectGroupUserRender()}
                          <Row className='mt-1'>
                            { renderExerciseHeader(exercise, exerciseIndex)}
                          </Row>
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
                          {selectGroupUserRender()}
                          <Row className='mt-1'>
                            { renderExerciseHeader(exercise, exerciseIndex)}
                          </Row>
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
                            onError={e => console.error('onError', e)}
                          />
                          <Row>
                            <CardAction title={'Аудіо скрипт'} actions='collapse' className={`draggable-cards`}>
                              <CardBody className='pt-0'>
                                {exercise.data.audio.script && parse(exercise.data.audio.script)}
                              </CardBody>
                            </CardAction>
                          </Row>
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
                          {selectGroupUserRender()}
                          <Row className='mt-1'>
                            { renderExerciseHeader(exercise, exerciseIndex)}
                          </Row>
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
                          {selectGroupUserRender()}
                          <Row className='mt-1'>
                            { renderExerciseHeader(exercise, exerciseIndex)}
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

                    if (exercise.type === 'article') {
                      if (exercise.data.article.type === 'article') {
                        return (
                          <Fragment>
                            {selectGroupUserRender()}
                            <Row className='mt-1'>
                            { renderExerciseHeader(exercise, exerciseIndex)}
                          </Row>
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
                            <Row className='mt-1'>
                            { renderExerciseHeader(exercise, exerciseIndex)}
                          </Row>
                            <Row>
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

                      if (exercise.data.article.type === 'custom_text') {
                        return (
                          <Fragment>
                            <Row className='mt-1'>
                            { renderExerciseHeader(exercise, exerciseIndex)}
                          </Row>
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
                                disabled={false}
                                type='textarea' 
                                id='articleText' 
                                rows='5' 
                                placeholder='Введіть текст статті' 
                                defaultValue={store.userAnswers[exercise.id] ? store.userAnswers[exercise.id] : '' }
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
                      return (
                        <Fragment>
                          {selectGroupUserRender()}
                          <Row className='mt-1'>
                            { renderExerciseHeader(exercise, exerciseIndex)}
                          </Row>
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

                    if (exercise.type === 'voice_recording') {

                      return (
                        <Fragment>
                          {selectGroupUserRender()}
                          <Row className='mt-1'>
                            { renderExerciseHeader(exercise, exerciseIndex)}
                          </Row>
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
                  {store.class.courseLesson && store.class.courseLesson.sections.map((section) => (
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
                          dispatch(getClassCourses())
                        }}>Змінити курс</Button>
                      
                    </ListGroupItem>
                    <ListGroupItem className='d-flex justify-content-between align-items-center'>
                        <Button onClick={() => {
                          dispatch(detachCourseLesson())
                        }}>Відкріпити курс</Button>
                      
                    </ListGroupItem>
                    <ListGroupItem className='d-flex justify-content-between align-items-center'>
                      
                      <Button onClick={() => dispatch(endPersonalLesson(store.class.id))}>Завершити урок</Button>
                      
                    </ListGroupItem>
                </ListGroup>
              </CardBody>
            </Card>
            
          </Fragment>
            <ClassHomeworkBlock classId={store.class ? store.class.id : null} openHomeworkModal={openHomeworkModal}/>
            <ClassLearnedLessonsBlock classId={store.class ? store.class.id : null} openLearnedLessonsModal={openLearnedLessonsModal}/>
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

      {
        homeworkExercises.length > 0 && (
          <div class="class-homework-card-open d-block d-flex align-items-center">
          <Card className='invoice-action-wrapper'>
            <CardBody>
                <Button outline color='danger' onClick={() => setHomeworkExercises([])}>Відмінити</Button>
                <Button
                  color='primary' 
                  style={{ marginLeft: 5 }} 
                  onClick={addHomeWork}
                >
                  Додати домашню роботу
                </Button>
            </CardBody>
          </Card>
        </div>
        )
      }

    </Fragment>
  )
  
}
export default GroupLessonView
