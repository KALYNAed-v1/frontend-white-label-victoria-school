// ** React Imports
import React, { Fragment, useEffect, useState } from 'react'
import parse from 'html-react-parser'
import Avatar from '@components/avatar'

// ** Store & Actions
import { useDispatch, useSelector } from 'react-redux'
import {  Book, FileText, Play } from 'react-feather'

import Spinner from '@src/@core/components/spinner/Loading-spinner'

import Select, {components} from 'react-select'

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
  CardSubtitle
} from 'reactstrap'

import { setActiveCourseLessonSection, setSelectedGroupUser } from './store'

import '@styles/react/libs/flatpickr/flatpickr.scss'
import '@styles/base/pages/app-invoice.scss'
import '@styles/react/libs/react-select/_react-select.scss'

import { usePopper } from 'react-popper';

import ClassHomeworkBlock from './homeworkBlock';

import ClassLearnedLessonsBlock from './learnedLessonsBlock';;
import RoomLinkBlock from './roomLinkBlock';
import { getExercise } from "../../../_shared/exercises";


const GroupLessonView = ({ store, openIrregularVerbs, openVocabulary, openHomeworkModal, openLearnedLessonsModal }) => {
  // ** Store Vars
  const dispatch = useDispatch()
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

  // ** Hooks
  const popper = usePopper(rangeRect, popperElement);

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

  const addToVocabulary = (word, translation, customTranslation, callback) => {

  }

  const addWordToVocabulary = () => {
    setIsAddingToVocabulary(true)

    addToVocabulary(translationSelectedText, translationText, translateOwnVariant, () => {
      setIsAddingToVocabulary(false)
      setIsSelectedAddingToVocabulary(false)
    })  
  }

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
        { selectGroupUserRender() }

        <Row className='mt-1'>
          { renderExerciseHeader(exercise, exerciseIndex)}
        </Row>

        <Exercise
          key={`school-admin-class-${store.class.id}-s-${store.selectedSection}-e-${exercise.id}`}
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
              <h4 className='alert-heading'>Клас в даному режимі доступний тільки для перегляду!</h4>
            </Alert>
          </Col>
          
          <Col xl={8} md={8} sm={12}>
          
            <Fragment>
            <Card>
            <Row>
              
            </Row>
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
                      ?.class
                      ?.courseLesson
                      ?.sections
                      ?.find(section => section.id === store?.selectedSection)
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
                  {store.class.courseLesson && store.class.courseLesson.sections.filter(section => !section.isHomework).map((section) => (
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
                    {store.selectedLesson && store.class.courseLesson.sections.filter(section => section.isHomework).map((section) => (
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
          
          <RoomLinkBlock store={store} />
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

      {/* {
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
      } */}

    </Fragment>
  )
  
}
export default GroupLessonView
