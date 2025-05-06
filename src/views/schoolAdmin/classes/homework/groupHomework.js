// ** React Imports
import React, { Fragment, useEffect, useState } from 'react'

import toast from 'react-hot-toast'
import parse from 'html-react-parser'
import Avatar from '@components/avatar'

// ** Store & Actions
import { useDispatch, useSelector } from 'react-redux'
import { Play, MoreVertical, MessageSquare } from 'react-feather'


import Select, {components} from 'react-select'

import { selectThemeColors } from '@utils'
import Spinner from '@src/@core/components/spinner/Loading-spinner'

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
  UncontrolledButtonDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem
} from 'reactstrap'
import useApi from '@src/api'
import '@styles/react/libs/flatpickr/flatpickr.scss'
import '@styles/base/pages/app-invoice.scss'
import '@styles/react/libs/react-select/_react-select.scss'
import { usePopper } from 'react-popper';
import { changeHomeworkStatus, clearExerciseAnswers, deleteExerciseFromHomework, removeHomework, setSelectedGroupUser } from './store';
import { useNavigate } from 'react-router-dom';
import { getExercise } from "../../../_shared/exercises";


const GroupHomeworkView = ({ store, homeworkId, openExerciseCommentsModal }) => {
  // ** Store Vars
  const dispatch = useDispatch()
  const navigate = useNavigate()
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
        } else {
          setTranslationLoading(true)
          setTranslationSelectedText(selection.toString())

          useApi.translate(selection.toString(), store?.class?.courseLesson?.course?.language).then((response) => {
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
        //setIsSelectedAddingToVocabulary(false)
      }
    }
  }

  const addToVocabulary = (word, translation, customTranslation, callback) => {
    useApi.schoolAdminVocabularyCreate({
      phrase: word,
      translation: translation,
      customTranslation: customTranslation || '',
      classId: store.class.id,
      language: store.class?.courseLesson?.course?.language,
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

  const renderExerciseHeader = (exercise, exerciseIndex) => {
    let content = null

    content = (
      <UncontrolledButtonDropdown className='dropdown-icon-wrapper'>
        <DropdownToggle color='primary' className='btn-sm' outline caret={true}>
          <MoreVertical size={16} />
        </DropdownToggle>
        <DropdownMenu>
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
            dispatch(deleteExerciseFromHomework({
              classId: store.class.id,
              exerciseId: exercise.id,
              homeworkId
            }))
            
          }}>
            Видалити вправу
          </DropdownItem>
          
          
        </DropdownMenu>
      </UncontrolledButtonDropdown> 
    )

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
          key={`school-admin-class-${store.class.id}-${store.class.homework.id}-s-${store.selectedSection}-e-${exercise.id}-u-${store.selectedGroupUser}`}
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
                
                <ListGroup block className='mb-75'>
                  
                <ListGroupItem className='d-flex justify-content-between align-items-center'>
                      
                      <Button
                        disabled={store.isStatusChanging}
                        onClick={() => {
                          dispatch(changeHomeworkStatus({
                            classId: store.class.id,
                            homeworkId: store.class.homework.id,
                            userId: store.selectedGroupUser,
                            status: 0
                          }))
                        }}
                      >Повернути на доопрацювання</Button>
                    
                  </ListGroupItem>

                  <ListGroupItem className='d-flex justify-content-between align-items-center'>
                      <Button
                        disabled={store.isStatusChanging}
                        onClick={() => {
                          dispatch(changeHomeworkStatus({
                            classId: store.class.id,
                            homeworkId: store.class.homework.id,
                            userId: store.selectedGroupUser,
                            status: 1
                          }))
                        }}
                      >Відмітити як виконану</Button>
                    
                  </ListGroupItem>

                  <ListGroupItem className='d-flex justify-content-between align-items-center'>
                      <Button
                        color='danger' 
                        disabled={store.isStatusChanging}
                        onClick={() => {
                          dispatch(removeHomework({
                            classId: store.class.id,
                            homeworkId: store.class.homework.id,
                            callback: () => {
                              navigate(`/classes/${store.class.id}`)
                            }
                          }))
                        }}
                      >Видалити</Button>
                      
                    </ListGroupItem>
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
export default GroupHomeworkView
