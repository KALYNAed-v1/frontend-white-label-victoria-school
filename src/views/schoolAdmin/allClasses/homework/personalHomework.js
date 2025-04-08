// ** React Imports
import React, { Fragment, useEffect, useState } from 'react'
import parse from 'html-react-parser'

import { Play } from 'react-feather'

import CardAction from '@components/card-actions'
import Spinner from '@src/@core/components/spinner/Loading-spinner'

import {
  Row, 
  Col, 
  Alert, 
  Button, 
  Card, 
  CardBody, 
  Input,
  Badge, 
  Label
} from 'reactstrap'

import '@styles/react/libs/flatpickr/flatpickr.scss'
import '@styles/base/pages/app-invoice.scss'
import '@styles/react/libs/react-select/_react-select.scss'
import { usePopper } from 'react-popper';
import { getExercise } from "../../../_shared/exercises";
import { useSelector } from "react-redux";

const PersonalHomeworkView = ({ store }) => {
  const { user } = useSelector(state => state.auth)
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

  const popper = usePopper(rangeRect, popperElement);

  useEffect(() => {
    if (!popper.state && translationSelectedText) {
      setTranslationSelectedText(null)
      setTranslateOwnVariant('')
    }
  }, [popper.state])

  const addToVocabulary = (word, translation, customTranslation, callback) => {}

  const addWordToVocabulary = () => {
    setIsAddingToVocabulary(true)

    addToVocabulary(translationSelectedText, translationText, translateOwnVariant, () => {
      setIsAddingToVocabulary(false)
      setIsSelectedAddingToVocabulary(false)
    })  
  }

  const renderExerciseHeader = (exercise, exerciseIndex) => {
    let content = null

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

    const Exercise = getExercise(exercise.type)

    return (
      <Fragment>
        { renderExerciseHeader(exercise, exerciseIndex) }

        <Exercise
          key={`school-admin-class-${store.class.id}-${store.class.homework.id}-s-${store.selectedSection}-e-${exercise.id}`}
          exercise={exercise}
          exerciseNativeIndex={exerciseNativeIndex}
          exerciseSettings={exerciseSettings}
          exerciseUserAnswers={store.userAnswers[exercise.id]}
          exerciseLessonSectionIndex={exerciseLessonSectionIndex}
          selectedSection={store?.selectedSection}
          userRole={user.role}
          readOnly={true}
          setAnswer={() => {}}
          addToVocabulary={addToVocabulary}
        />

        { renderExerciseFooter() }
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
          <Col xs={12}>
            <Alert color='warning'>
              <h4 className='alert-heading'>Вчитель не може виправляти відповіді! Відповіді надає тільки студент!</h4>
            </Alert>
          </Col>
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
                      ?.class
                      ?.homework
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
                </CardBody>
              </Card>
            </Fragment>
          </Col>
          <Col xl={4} md={4} sm={12}>
          <Fragment>
            <Card className='invoice-action-wrapper'>
              <CardBody>
                
                
              </CardBody>
            </Card>
            
          </Fragment>

          {store.class.type === 'personal' && store.class.student && store.class.student.notes && store.class.student.notes !== '' && (
            <Fragment>
              <CardAction title={'Коментар про учня'} actions='collapse'>
                <Card className='invoice-action-wrapper'>
                  <CardBody>
                    {store.class.student.notes}
                  </CardBody>
                </Card>
              </CardAction>
          </Fragment>
          )}
          </Col>
        </Row>
      </div>
      
    </Fragment>
  )
  
}
export default PersonalHomeworkView
