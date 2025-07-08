// ** React Imports
import React, { Fragment, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import parse from 'html-react-parser'

import Spinner from '@src/@core/components/spinner/Loading-spinner'

// ** Store & Actions
import { useDispatch, useSelector } from 'react-redux'
import { Play, MessageSquare } from 'react-feather'

import { usePopper } from 'react-popper';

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
  Label
} from 'reactstrap'
import { addAnswer, addAnswerApi, learnLessonApi, setActiveCourseLessonSection } from './store'

import useApi from '@src/api'

import '@styles/react/libs/flatpickr/flatpickr.scss'
import '@styles/base/pages/app-invoice.scss'
import '@styles/react/libs/react-select/_react-select.scss'

import { getExercise } from "../../../_shared/exercises";

const PersonalLessonView = ({ store, lessonId, openExerciseCommentsModal }) => {
  // ** Store Vars
  const dispatch = useDispatch()
  const { user } = useSelector(state => state.auth)

  // ** Hooks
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

  const popper = usePopper(rangeRect, popperElement);

  useEffect(() => {
    if (!popper.state && translationSelectedText) {
      setTranslationSelectedText(null)
      setTranslateOwnVariant('')
    }
  }, [popper.state])

  useEffect(() => {
    if (store.marathon.courseLesson && store.selectedSection) {
      const selectedSectionForPosition = store
        .marathon
        .courseLesson
        .sections.find(section => section.id === store.selectedSection)

      if (selectedSectionForPosition) {
        setSectionPoosition(parseInt(selectedSectionForPosition.position) + 1)
      }
    }              
  }, [store.selectedSection])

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

          useApi.translate(selection.toString(), store?.marathon?.courseLesson?.course?.language).then((response) => {
            setTranslationErrorText(null)
            setTranslationText(response.data.data.translation)
            setTranslationAudio(new Audio(response.data.data.signedUrl))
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
        setTranslationAudio(null)
      }
    }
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

  const playTranslationAudio = () => {
    if (translationAudio) {
      translationAudio.play()
    }
  }

  let initAudio = (phrase) => {
    const utterThis = new SpeechSynthesisUtterance(phrase);
    utterThis.voice = window.speechSynthesis.getVoices().find(voice => voice.lang === 'en-US');
    utterThis.addEventListener("error", (event) => {
      console.error(
        `An error has occurred with the speech synthesis: ${event}`,
      );
    });

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterThis);
  };

  const renderNextButton = () => {
    let content = null

    store.marathon.courseLesson && store.marathon.courseLesson.sections.filter(section => !section.isHomework)
                      
    
    if (store.marathon.courseLesson) {
      const currentSection = store
        ?.marathon
        ?.courseLesson
        ?.sections
        ?.find(section => section.id === store?.selectedSection)

      let nextSections = store
        ?.marathon
        ?.courseLesson
        ?.sections
        ?.filter(section => !section.isHomework && section.position > currentSection?.position)
        ?.slice()
        ?.sort((a, b) => {
          return parseInt(a.position) - parseInt(b.position);
        })

      if (nextSections?.length > 0) {
        content = (
          <div className='divider'>
            <div className='divider-text'>
              <Button color='primary'
                onClick={() => dispatch(setActiveCourseLessonSection(nextSections[0].id))}
              >
                Наступний розділ
              </Button>
            </div>
          </div>
        )
      } else {
        content = (
          <div className='divider'>
            <div className='divider-text'>
              <Button
                disabled={store.isLearning}
                color='primary'
                onClick={() => dispatch(learnLessonApi({
                  marathonId: store.marathon.id,
                  lessonId: store.marathon.courseLesson.id
                }))}
              >
                Наступний урок
              </Button>
            </div>
          </div>
        )
      }
    }

    return content
  }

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

  const renderExerciseHeader = (exercise, exerciseIndex, exerciseLessonSectionIndex) => {
    exerciseLessonSectionIndex = Number
    .isSafeInteger(
      Number.parseInt(exerciseLessonSectionIndex)
    ) ? Number.parseInt(exerciseLessonSectionIndex) + 1 : 1

    return (
      <Fragment>
        <Col sm={12}>
          <Row>
            <Col sm={11}>
              {
                exercise.name &&
                exercise.name !== '' &&
                exercise.name !== '<p></p>' &&
                exercise.name !== '<p></p>\n' &&
                exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' ? (
                  <span className='d-block text-start'>
                      <h4>
                        <Badge color='primary'>{exerciseLessonSectionIndex}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
                    </span>
                ) : null
              }
            </Col>
            <Col sm={1}>
                <span className='d-block text-end mb-1'>
                  <Button.Ripple className='btn-icon' outline onClick={() => openExerciseCommentsModal(exercise.id)}>
                    <MessageSquare size={14} />
                  </Button.Ripple>
                </span>
            </Col>
          </Row>
        </Col>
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

  const renderExercise = (exercise, exerciseIndex, exerciseNativeIndex) => {
    const exerciseSettings = store
      ?.lessonSettings
      ?.filter((ls) =>
        parseInt(ls.classId) === parseInt(store.marathon.id) &&
        parseInt(ls.lessonId) === parseInt(store.marathon.courseLesson.id) &&
        parseInt(ls.exerciseId) === parseInt(exercise.id)
      )

    if (exerciseSettings?.find((ls) => ls.key === 'hidden' && parseInt(ls.value) === 1)) {
      return renderExerciseHidden()
    }

    const exerciseLessonSectionIndex = store
      ?.marathon
      ?.courseLesson
      ?.sections
      ?.find(section => section.id === store?.selectedSection)
        ?.position || 0

    const Exercise = getExercise(exercise.type)

    return (
      <Fragment>
        { renderExerciseHeader(exercise, exerciseIndex, exerciseLessonSectionIndex) }

        <Exercise
          key={`marathon-${store.marathon.id}-s-${store.selectedSection}-e-${exercise.id}`}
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
          classId={store?.class?.id}
        />

        { renderExerciseFooter() }
      </Fragment>
    )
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
      marathonId: store.marathon.id,
      lessonId: store.marathon.courseLesson.id,
      exerciseId: exercise.id,
      isMultipleAnswers: payload.isMultipleAnswers,
      answer: payload.answer
    }))
  }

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
                  {
                    store
                      ?.marathon
                      ?.courseLesson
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
                          exercise.name !== '<p></p>\n' &&
                          exercise.type !== 'notify' &&
                          exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== ''
                        ) {
                          exerciseIndex++;
                        }
                    
                        return renderExercise(exercise, exerciseIndex, exerciseNativeIndex)
                      })
                  }

                  { renderNextButton() }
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
                      ?.marathon
                      ?.courseLesson
                      ?.sections
                      ?.filter(section => !section.isHomework)
                      ?.slice()
                      ?.sort((a, b) => {
                        return parseInt(a.position) - parseInt(b.position);
                      })
                      ?.map((section) => (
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
          </Col>
        </Row>
      </div>
    </Fragment>
  )
  
}
export default PersonalLessonView
