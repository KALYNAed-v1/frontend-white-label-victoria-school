import { useDispatch, useSelector } from "react-redux"

import Spinner from '@src/@core/components/spinner/Loading-spinner'
import { Alert, Col, Row, Button } from "reactstrap"
import { Link, useParams, useNavigate } from "react-router-dom"
import { Fragment, useEffect, useState } from "react"
import WS from '../../../../@core/ws'
import { changeExerciseSetting, clearExerciseAnswersState, getClassHomework, getClassWithLesson } from "./store"
import IrregularVerbsModal from "../detail/irregularVerbsModal"
import ClassVocabularyModal from "../detail/vocabularyModal"
import PersonalHomeworkView from "./personalLesson"
import { ArrowLeft } from "react-feather"
import ExerciseCommentsModal from "./exerciseCommentsModal"


const ClassHomeworkDetail = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const user = useSelector((state) => state.auth.user)
  const store = useSelector((state) => state.studentClassHomework)

  const [irregularVerbsModalOpened, setIrregularVerbsModalOpened] = useState(false)
  const [vocabullaryModalOpened, setVocabularyModalOpened] = useState(false)
  const [selectedExerciseComments, setSelectedExerciseComments] = useState(null)

  const { classId, homeworkId } = useParams()

  useEffect(() => {
    dispatch(getClassHomework({
      classId: parseInt(classId),
      homeworkId: parseInt(homeworkId),
    }))
  }, [classId, homeworkId])

  useEffect(() => {
    WS.getConnection().on('class:changeExerciseSetting', (data) => {
      if (parseInt(id) == parseInt(data.classId)) {
        dispatch(changeExerciseSetting(data))
      }
    })

    WS.getConnection().on('class:clearExerciseAnswers', (data) => {
      if (parseInt(id) == parseInt(data.classId) && parseInt(user.id) === parseInt(data.params.userId)) {
        dispatch(clearExerciseAnswersState(data))
      }
    })

    return () => {
      WS.getConnection().off('class:changeExerciseSetting')
      WS.getConnection().off('class:clearExerciseAnswers')
    }
  }, [classId, homeworkId])

  console.log(store)

  if (store.isLoading) {
    return (
      <Spinner />
    )
  }

  if (store.error) {
    return (
      <Alert color='danger'>
        <h4 className='alert-heading'>Класу не існує</h4>
        <div className='alert-body'>
          {store.error}. Перейти до списку всіх груп: <Link to='/classes'>Список класів</Link>
        </div>
      </Alert>
    )
  }

  if (!store.isLoading && !store.class) {
    return (
      <Alert color='danger'>
        <h4 className='alert-heading'>Класу не існує</h4>
        <div className='alert-body'>
          Класу з ідентифікатором: {classId} не існує. Перейти до списку всіх груп: <Link to='/classes'>Список класів</Link>
        </div>
      </Alert>
    )
  }

  if (!store.isLoading && store.class) {
    if (store.class.type === 'personal') {
      return (
        <Fragment>
          <Row className='mb-1'>
            <Col xs={12}>
              <Button.Ripple className='btn-icon' outline color='primary' onClick={() => {
                navigate(`/classes/${classId}`)
              }}>
                <ArrowLeft size={16} />
              </Button.Ripple>
            </Col>
          </Row>
          <PersonalHomeworkView
            store={store}
            openIrregularVerbs={() => setIrregularVerbsModalOpened(true)} 
            openVocabulary={() => setVocabularyModalOpened(true)} 
            openExerciseCommentsModal={setSelectedExerciseComments}
          />
          <IrregularVerbsModal open={irregularVerbsModalOpened} close={() => setIrregularVerbsModalOpened(false)} />
          <ClassVocabularyModal store={store} open={vocabullaryModalOpened} close={() => setVocabularyModalOpened(false)} />
          <ExerciseCommentsModal receiverId={store.class.teacherId} classId={classId} exerciseId={selectedExerciseComments} closeModal={() => setSelectedExerciseComments(null)} />
        </Fragment>
      )
    } else {
      return (
        <Fragment>
          <Row className='mb-1'>
            <Col xs={12}>
              <Button.Ripple className='btn-icon' outline color='primary' onClick={() => {
                navigate(`/classes/${classId}`)
              }}>
                <ArrowLeft size={16} />
              </Button.Ripple>
            </Col>
          </Row>
          <PersonalHomeworkView
            store={store}
            openIrregularVerbs={() => setIrregularVerbsModalOpened(true)} 
            openVocabulary={() => setVocabularyModalOpened(true)} 
            openExerciseCommentsModal={setSelectedExerciseComments}
          />
          <IrregularVerbsModal open={irregularVerbsModalOpened} close={() => setIrregularVerbsModalOpened(false)} />
          <ClassVocabularyModal store={store} open={vocabullaryModalOpened} close={() => setVocabularyModalOpened(false)} />
          <ExerciseCommentsModal receiverId={store.class.teacherId} classId={classId} exerciseId={selectedExerciseComments} closeModal={() => setSelectedExerciseComments(null)} />
        </Fragment>
      )
    }
    
  }
}

export default ClassHomeworkDetail