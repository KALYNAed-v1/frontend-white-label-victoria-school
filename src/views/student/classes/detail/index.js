import { useDispatch, useSelector } from "react-redux"

import Spinner from '@src/@core/components/spinner/Loading-spinner'
import { Alert, Col, Nav, NavItem, NavLink, Row, TabContent, TabPane } from "reactstrap"
import { Link, useParams, useLocation } from "react-router-dom"
import { Fragment, useEffect, useState } from "react"
import WS from '../../../../@core/ws'
import { addAnswer, addUsersOnline, changeExerciseSetting, clearExerciseAnswersState, getClass, getClassWithLesson, removeUsersOnline, setUsersOnline } from "./store"
import PersonalLessonView from "./personalLesson"
import GroupLessonView from "./groupLesson"
import CoursesModal from "./coursesModal"
import IrregularVerbsModal from "./irregularVerbsModal"
import ClassVocabularyModal from "./vocabularyModal"
import HomeWorkModal from "./homeworkModal"
import LearnedLessonsModal from "./learnedLessonsModal"
import FeedbackModal from "./feedbackModal"
import ExerciseCommentsModal from "./exerciseCommentsModal"


const ClassDetail = () => {
  const dispatch = useDispatch()
  const user = useSelector((state) => state.auth.user)
  const store = useSelector((state) => state.studentClass)
  const [irregularVerbsModalOpened, setIrregularVerbsModalOpened] = useState(false)
  const [vocabullaryModalOpened, setVocabularyModalOpened] = useState(false)
  const [homeworkModalOpened, setHomeworkModalOpened] = useState(false)
  const [learnedLessonsModalOpened, setLearnedLessonsModalOpened] = useState(false)
  const [feedbackModalOpened, setFeedbackModalOpened] = useState(false)
  const [selectedExerciseComments, setSelectedExerciseComments] = useState(null)

  const { id } = useParams()
  const search = useLocation().search;
  const lessonId = new URLSearchParams(search).get('lesson');

  useEffect(() => {
    if (lessonId && id) {
      dispatch(getClassWithLesson({
        classId: parseInt(id),
        lessonId
      }))
    } else if (!lessonId && id) {
      dispatch(getClass(parseInt(id)))
    }
  }, [lessonId, id])

  useEffect(() => {
    WS.getConnection().on('class:courseChanged', (data) => {
      if (parseInt(id) == parseInt(data.classId)) {
        dispatch(getClass(parseInt(id)))
      }
    })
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

    WS.getConnection().on('class:newTeacherAnswer', (data) => {
      
      if (parseInt(id) === parseInt(data.classId)) {
        dispatch(addAnswer(data))
      }
    })

    WS.getConnection().on('class:lessonEnded', (data) => {
      
      if (parseInt(id) === parseInt(data.classId)) {
        setFeedbackModalOpened(true)
      }
    })

    // WS.getConnection().on('class:getOnline', (data) => {
    //   dispatch(setUsersOnline(data.users))
    // })

    // WS.getConnection().on('online', (data) => {
    //   dispatch(addUsersOnline(data.users))
    // })

    // WS.getConnection().on('offline', (data) => {
    //   dispatch(removeUsersOnline(data.users))
    // })

    return () => {
      WS.getConnection().off('class:courseChanged')
      WS.getConnection().off('class:changeExerciseSetting')
      WS.getConnection().off('class:clearExerciseAnswers')
      WS.getConnection().off('class:newTeacherAnswer')
      WS.getConnection().off('class:lessonEnded')
      // WS.getConnection().off('class:getOnline')
      // WS.getConnection().off('online')
      // WS.getConnection().off('offline')
    }
  }, [id])

  // useEffect(() => {
  //   if (store.class && store.class.teacher) {
  //     WS.getConnection().emit('class:getOnline', { users: [store.class.teacher.id] })
  //   }
  // }, [store.class])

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
          Класу з ідентифікатором: {id} не існує. Перейти до списку всіх груп: <Link to='/classes'>Список класів</Link>
        </div>
      </Alert>
    )
  }

  if (!store.isLoading && store.class) {
    if (store.class.type === 'personal') {
      return (
        <Fragment>
          <PersonalLessonView
            store={store}
            lessonId={lessonId} 
            openIrregularVerbs={() => setIrregularVerbsModalOpened(true)} 
            openVocabulary={() => setVocabularyModalOpened(true)} 
            openHomeworkModal={() => setHomeworkModalOpened(true)}
            openLearnedLessonsModal={() => setLearnedLessonsModalOpened(true)}
            openExerciseCommentsModal={setSelectedExerciseComments}
          />
          <CoursesModal classId={store.class.id} lessonId={lessonId} />
          <HomeWorkModal classId={store.class.id} opened={homeworkModalOpened} close={() => setHomeworkModalOpened(false)} />
          <IrregularVerbsModal open={irregularVerbsModalOpened} close={() => setIrregularVerbsModalOpened(false)} />
          <ClassVocabularyModal store={store} open={vocabullaryModalOpened} close={() => setVocabularyModalOpened(false)} />
          <LearnedLessonsModal classId={store.class.id} opened={learnedLessonsModalOpened} close={() => setLearnedLessonsModalOpened(false)} />
          <FeedbackModal classId={store.class.id} show={feedbackModalOpened} closeModal={() => setFeedbackModalOpened(false)} />
          <ExerciseCommentsModal receiverId={store.class.teacherId} classId={store.class.id} lessonId={lessonId} exerciseId={selectedExerciseComments} closeModal={() => setSelectedExerciseComments(null)} />
        </Fragment>
      )
    } else {
      return (
        <Fragment>
          <PersonalLessonView
            store={store}
            lessonId={lessonId} 
            openIrregularVerbs={() => setIrregularVerbsModalOpened(true)} 
            openVocabulary={() => setVocabularyModalOpened(true)} 
            openHomeworkModal={() => setHomeworkModalOpened(true)}
            openExerciseCommentsModal={setSelectedExerciseComments}
          />
          <HomeWorkModal classId={store.class.id} opened={homeworkModalOpened} close={() => setHomeworkModalOpened(false)} />
          <CoursesModal classId={store.class.id} lessonId={lessonId} />
          <IrregularVerbsModal open={irregularVerbsModalOpened} close={() => setIrregularVerbsModalOpened(false)} />
          <ClassVocabularyModal store={store} open={vocabullaryModalOpened} close={() => setVocabularyModalOpened(false)} />
          <LearnedLessonsModal classId={store.class.id} opened={learnedLessonsModalOpened} close={() => setLearnedLessonsModalOpened(false)} />
          <FeedbackModal classId={store.class.id} show={feedbackModalOpened} closeModal={() => setFeedbackModalOpened(false)} />
          <ExerciseCommentsModal receiverId={store.class.teacherId} classId={store.class.id} lessonId={lessonId} exerciseId={selectedExerciseComments} closeModal={() => setSelectedExerciseComments(null)} />
        </Fragment>
      )
    }
    
  }
}

export default ClassDetail