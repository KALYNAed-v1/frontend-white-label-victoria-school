import { useDispatch, useSelector } from "react-redux"

import Spinner from '@src/@core/components/spinner/Loading-spinner'
import { Alert } from "reactstrap"
import { Link, useParams } from "react-router-dom"
import { Fragment, useEffect, useState } from "react"
import { getClass } from "./store"
import PersonalLessonView from "./personalLesson"
import CoursesModal from "./coursesModal"
import GroupLessonView from "./groupLesson"
import WS from '../../../../@core/ws'
import { addAnswer } from "./store"
import IrregularVerbsModal from "./irregularVerbsModal"
import ClassVocabularyModal from "./vocabularyModal"
import HomeWorkModal from "./homeworkModal"
import LearnedLessonsModal from "./learnedLessonsModal"
import ExerciseCommentsModal from "./exerciseCommentsModal"
import EndGroupLessonModal from "./endGroupLessonModal"
import EndPersonalLessonModal from "./endPersonalLessonModal"
import WhiteboardModal from "./whiteboardModal"
import { openModal } from "./whiteboardModal/store"


const ClassDetail = () => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.teacherClass)
  const [irregularVerbsModalOpened, setIrregularVerbsModalOpened] = useState(false)
  const [vocabullaryModalOpened, setVocabularyModalOpened] = useState(false)
  const [homeworkModalOpened, setHomeworkModalOpened] = useState(false)
  const [learnedLessonsModalOpened, setLearnedLessonsModalOpened] = useState(false)
  const [selectedExerciseComments, setSelectedExerciseComments] = useState(null)
  const { id } = useParams()
  
  useEffect(() => {
    dispatch(getClass(parseInt(id)))
  }, [id])

  useEffect(() => {
    WS.getConnection().on(`class:${id}:addStudentAnswer`, (data) => dispatch(addAnswer(data)))

    // WS.getConnection().on('class:newUserAnswer', (data) => {
      
    //   if (parseInt(id) === parseInt(data.classId)) {
    //     dispatch(addAnswer(data))
    //   }
    // })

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
      WS.getConnection().off(`class:${id}:addStudentAnswer`)
      // WS.getConnection().off('class:getOnline')
      // WS.getConnection().off('class:online')
      // WS.getConnection().off('class:offline')
    }
  }, [id])

  // useEffect(() => {
  //   if (store.class) {
  //     if (store.class.type === 'personal') {
  //       WS.getConnection().emit('class:getOnline', { users: [store.class.student.id] })
  //     } else {
  //       if (store.class.group && store.class.group.groupUsers) {
  //         WS.getConnection().emit('class:getOnline', { users: store.class.group.groupUsers.map(gu => gu.userId) })
  //       }
  //     }
  //   }
  // }, [store.class])

  if (store.isLoading) {
    return (
      <Spinner />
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
            openIrregularVerbs={() => setIrregularVerbsModalOpened(true)} 
            openVocabulary={() => setVocabularyModalOpened(true)} 
            openHomeworkModal={() => setHomeworkModalOpened(true)}
            openLearnedLessonsModal={() => setLearnedLessonsModalOpened(true)}
            openExerciseCommentsModal={setSelectedExerciseComments}
            openWhiteboardModal={() => dispatch(openModal())}
          />
          <CoursesModal classId={store.class.id}/>
          <HomeWorkModal classId={store.class.id} opened={homeworkModalOpened} close={() => setHomeworkModalOpened(false)} />
          <IrregularVerbsModal open={irregularVerbsModalOpened} close={() => setIrregularVerbsModalOpened(false)} />
          <ClassVocabularyModal store={store} open={vocabullaryModalOpened} close={() => setVocabularyModalOpened(false)} />
          <LearnedLessonsModal classId={store.class.id} opened={learnedLessonsModalOpened} close={() => setLearnedLessonsModalOpened(false)} />
          <ExerciseCommentsModal receiverId={store.class.userId} classId={store.class.id} exerciseId={selectedExerciseComments} closeModal={() => setSelectedExerciseComments(null)} />
          <EndPersonalLessonModal store={store} />
          <WhiteboardModal classId={store.class.id} />
        </Fragment>
      )
    } else {
      return (
        <Fragment>
          <GroupLessonView 
            store={store} 
            openIrregularVerbs={() => setIrregularVerbsModalOpened(true)}
            openVocabulary={() => setVocabularyModalOpened(true)} 
            openHomeworkModal={() => setHomeworkModalOpened(true)}
            openLearnedLessonsModal={() => setLearnedLessonsModalOpened(true)}
            openExerciseCommentsModal={setSelectedExerciseComments}
            openWhiteboardModal={() => dispatch(openModal())}
          />
          <HomeWorkModal classId={store.class.id} opened={homeworkModalOpened} close={() => setHomeworkModalOpened(false)} />
          <CoursesModal classId={store.class.id} />
          <IrregularVerbsModal open={irregularVerbsModalOpened} close={() => setIrregularVerbsModalOpened(false)} />
          <ClassVocabularyModal store={store} open={vocabullaryModalOpened} close={() => setVocabularyModalOpened(false)} />
          <LearnedLessonsModal classId={store.class.id} opened={learnedLessonsModalOpened} close={() => setLearnedLessonsModalOpened(false)} />
          <ExerciseCommentsModal receiverId={store.selectedGroupUser} classId={store.class.id} exerciseId={selectedExerciseComments} closeModal={() => setSelectedExerciseComments(null)} />
          <EndGroupLessonModal store={store} />
          <WhiteboardModal classId={store.class.id} />
        </Fragment>
      )
    }
  }
}

export default ClassDetail