// ** React Imports
import React, { Fragment, useEffect, useState } from 'react'

import toast from 'react-hot-toast'
import parse from 'html-react-parser'
import Select, { components } from 'react-select'

import {
  Row,
  Col,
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
  UncontrolledButtonDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
  CardSubtitle
} from 'reactstrap'

import { Book, FileText, Play, MoreVertical, MessageSquare } from 'react-feather'

import { useDispatch, useSelector } from 'react-redux'
import { usePopper } from 'react-popper';

import Avatar from '@components/avatar'
import Spinner from '@src/@core/components/spinner/Loading-spinner'
import useApi from '@src/api'
import { selectThemeColors } from '@utils'


import {
  addAnswerApi,
  addTeacherAnswer,
  changeClassExerciseSetting,
  clearExerciseAnswers,
  createHomework,
  createHomeworkFromSection,
  detachCourseLesson,
  setActiveCourseLessonSection,
  setEndGroupLessonModalOpened,
  setSelectedGroupUser
} from './store'

import '@styles/react/libs/flatpickr/flatpickr.scss'
import '@styles/base/pages/app-invoice.scss'
import '@styles/react/libs/react-select/_react-select.scss'

import ClassHomeworkBlock from './homeworkBlock';
import ClassLearnedLessonsBlock from './learnedLessonsBlock';
import RoomLinkBlock from './roomLinkBlock';

import { openModal, getClassCourses } from './coursesModal/store';

import { getExercise } from '../../../_shared/exercises';


const GroupLessonView = ({
   store,
   openIrregularVerbs,
   openVocabulary,
   openHomeworkModal,
   openLearnedLessonsModal,
   openWhiteboardModal,
   openExerciseCommentsModal
}) => {
  // ** Store Vars
  const dispatch = useDispatch()
  const { user } = useSelector(state => state.auth)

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
  const [translationAudio, setTranslationAudio] = useState(null)

  // ** Hooks
  const popper = usePopper(rangeRect, popperElement);

  useEffect(() => {
    if (!popper.state && translationSelectedText) {
      setTranslationSelectedText(null)
      setTranslateOwnVariant('')
    }
  }, [popper.state])

  useEffect(() => {
    const selectedSectionForPosition = store
      ?.class
      ?.courseLesson
      ?.sections
      ?.find(section => section.id === store?.selectedSection)

    if (selectedSectionForPosition) {
      setSectionPoosition(parseInt(selectedSectionForPosition.position) + 1)
    }
  }, [store?.selectedSection])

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
      userId: store.selectedGroupUser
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
    dispatch(addAnswerApi({
      classId: store.class.id,
      exerciseId: exercise.id,
      isMultipleAnswers: payload.isMultipleAnswers,
      answer: payload.answer
    }))
  }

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
        } else {
          setTranslationLoading(true)
          setTranslationSelectedText(selection.toString())

          useApi.translate(selection.toString(), store.class.courseLesson.course.language).then((response) => {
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
    useApi.teacherVocabularyCreate({
      phrase: word,
      translation: translation,
      customTranslation: customTranslation || '',
      classId: store.class.id,
      language: store.class.courseLesson.course.language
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
    document.addEventListener('mouseup', translate)

    return () => {
      // document.removeEventListener('selectionchange', translationSelection)
      document.removeEventListener('ontouchend', translate)
      document.removeEventListener('mouseup', translate)
    }
  }, []);

  const GroupUserComponent = ({ data, ...props }) => {
    const status = store.usersOnline.includes(data.id) ? 'online' : 'offline';

    return (
      <components.Option {...props}>
        <div className='d-flex flex-wrap align-items-center'>
          { data.avatar ? 
            (<Avatar className='my-0 me-1' size='sm' img={data.avatar.originalUrl} status={status} />) :
            (<Avatar className='my-0 me-1' size='sm' initials content={`${data.firstName} ${data.lastName}`} status={status} />)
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
                store.lessonSettings &&
                store.lessonSettings.find((ls) =>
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
                store.lessonSettings &&
                store.lessonSettings.find((ls) =>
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
                    userId: store.selectedGroupUser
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
                store.lessonSettings &&
                store.lessonSettings.find((ls) =>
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
                store.lessonSettings &&
                store.lessonSettings.find((ls) =>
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
                store.lessonSettings &&
                store.lessonSettings.find((ls) =>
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
                    userId: store.selectedGroupUser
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
            <Button.Ripple className='btn-sm btn-icon me-1' outline onClick={() => openExerciseCommentsModal(exercise.id)}>
              <MessageSquare size={16} />
            </Button.Ripple>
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

  const renderExerciseFooter = () => {
    return (
      <Fragment>
        <div className='divider'>
          <div className='divider-text'></div>
        </div>
      </Fragment>
    )
  }

  const renderExerciseHidden = () => {
    return (
      <Row className="col-xs-1 text-center">
        <h2>Вправу приховано</h2>
      </Row>
    )
  }

  const renderExercise = (exercise, exerciseIndex, exerciseNativeIndex) => {
    const exerciseSettings = store
      ?.lessonSettings
      ?.filter((ls) =>
        parseInt(ls.classId) === parseInt(store.class.id) &&
        parseInt(ls.lessonId) === parseInt(store.class.courseLesson.id) &&
        parseInt(ls.exerciseId) === parseInt(exercise.id)
      )

      const exerciseLessonSectionIndex = store
        ?.class
        ?.courseLesson
        ?.sections
        ?.find(section => section.id === store?.selectedSection)
          ?.position || 0

    const exerciseHidden = exerciseSettings?.find((es) => es.key === 'hidden' && parseInt(es.value) === 1)
    const Exercise = getExercise(exercise.type)

    return (
      <Fragment>
        { selectGroupUserRender() }

        <Row className='mt-1'>
          { renderExerciseHeader(exercise, exerciseIndex)}
        </Row>

        {
          exerciseHidden ? renderExerciseHidden() : (
            <Exercise
              key={`teacher-class-${store.class.id}-s-${store.selectedSection}-e-${exercise.id}-u-${store.selectedGroupUser}`}
              exercise={exercise}
              exerciseNativeIndex={exerciseNativeIndex}
              exerciseSettings={exerciseSettings}
              exerciseUserAnswers={store.userAnswers[exercise.id]}
              exerciseLessonSectionIndex={exerciseLessonSectionIndex}
              selectedSection={store?.selectedSection}
              userRole={user.role}
              readOnly={false}
              setAnswer={setAnswer}
              addToVocabulary={addToVocabulary}
            />
          )
        }

        { renderExerciseFooter() }
      </Fragment>
    )
  }

  let exerciseIndex = 0;

  return (
    <Fragment>
      <div className='invoice-add-wrapper'>
        <Row className='invoice-add'>
          <Col xl={8} md={8} sm={12}>
            <Fragment>
            <Card>
              <CardBody className='invoice-padding translation-area'>
                { store.class && (<CardTitle tag='h4'>{ store.class.name }</CardTitle>) }
                { store.class && store.class.courseLesson 
                  ? (<CardSubtitle className='mb-1'>Урок: {`${store.class.courseLesson.course.name} | ${store.class.courseLesson.courseSection.name} | ${store.class.courseLesson.name}`}</CardSubtitle>) 
                  : null }
                </CardBody>
              </Card>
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
                    ?.class
                    ?.courseLesson
                    ?.sections.find(section => section.id === store.selectedSection)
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
                        exercise.name !== '<p></p>\n' &&
                        exercise.type !== 'notify' &&
                        exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== ''
                      ) {
                        exerciseIndex++;
                      }

                      if (store.lessonSettings &&
                        store.lessonSettings.find((ls) =>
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
                  {store?.class?.courseLesson?.sections?.filter(section => !section.isHomework).map((section) => (
                    <ListGroupItem className='d-flex justify-content-between align-items-center'>
                      <span onClick={() => { dispatch(setActiveCourseLessonSection(section.id)) }}>
                        {store?.selectedSection === section.id ? <b>{section.name}</b> : section.name }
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
                  {store?.class?.courseLesson?.sections?.filter(section => section.isHomework).map((section) => (
                    <ListGroupItem className='d-flex justify-content-between align-items-center'>
                      <span onClick={() => { dispatch(setActiveCourseLessonSection(section.id)) }}>
                        {store?.selectedSection === section.id ? <b>{section.name}</b> : section.name }
                      </span>
                      
                    </ListGroupItem>
                  ))}

                </ListGroup>
                <ListGroup block className='mb-75'>
                  <ListGroupItem className='d-flex justify-content-between align-items-center'>
                    <Button
                      onClick={() => dispatch(createHomeworkFromSection({ classId: store?.class?.id }))}
                    >Додати до виконання</Button>
                  </ListGroupItem>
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
                      
                      <Button onClick={() => dispatch(setEndGroupLessonModalOpened(true))}>Завершити урок</Button>
                      
                    </ListGroupItem>
                </ListGroup>
              </CardBody>
            </Card>
            
          </Fragment>
          <RoomLinkBlock store={store} />
            <ClassHomeworkBlock classId={store.class ? store.class.id : null} openHomeworkModal={openHomeworkModal}/>
            <ClassLearnedLessonsBlock classId={store.class ? store.class.id : null} openLearnedLessonsModal={openLearnedLessonsModal}/>
          </Col>
        </Row>
      </div>
      <div class="class-irregular-verbs-button-open d-block">
        {/* <div className="">
          <Button className="btn-icon" color='primary' id='whiteboardOpenButton' onClick={openWhiteboardModal}>
            <Trello size={16}/>
          </Button>
          <UncontrolledTooltip placement='left' target='whiteboardOpenButton'>
            Whiteboard
          </UncontrolledTooltip>
        </div> */}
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
