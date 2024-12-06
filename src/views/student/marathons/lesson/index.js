import { useDispatch, useSelector } from "react-redux"

import Spinner from '@src/@core/components/spinner/Loading-spinner'
import { Alert,  } from "reactstrap"
import { Link, useParams, useLocation } from "react-router-dom"
import { Fragment, useEffect } from "react"
import WS from '../../../../@core/ws'
import { getMarathonWithLesson } from "./store"
import PersonalLessonView from "./personalLesson"


const ClassDetail = () => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.studentMarathonLesson)

  const { id, lessonId } = useParams()
  const search = useLocation().search;
  const courseId = new URLSearchParams(search).get('course');

  useEffect(() => {
    if (courseId && lessonId && id) {
      dispatch(getMarathonWithLesson({
        marathonId: parseInt(id),
        lessonId,
        courseId
      }))
    }
  }, [lessonId, id])

  // useEffect(() => {
  //   WS.getConnection().on('class:courseChanged', (data) => {
  //     if (parseInt(id) == parseInt(data.classId)) {
  //       dispatch(getClass(parseInt(id)))
  //     }
  //   })
  //   WS.getConnection().on('class:changeExerciseSetting', (data) => {
  //     if (parseInt(id) == parseInt(data.classId)) {
  //       dispatch(changeExerciseSetting(data))
  //     }
  //   })

  //   WS.getConnection().on('class:clearExerciseAnswers', (data) => {
  //     if (parseInt(id) == parseInt(data.classId) && parseInt(user.id) === parseInt(data.params.userId)) {
  //       dispatch(clearExerciseAnswersState(data))
  //     }
  //   })

  //   WS.getConnection().on('class:newTeacherAnswer', (data) => {
      
  //     if (parseInt(id) === parseInt(data.classId)) {
  //       dispatch(addAnswer(data))
  //     }
  //   })

  //   return () => {
  //     WS.getConnection().off('class:courseChanged')
  //     WS.getConnection().off('class:changeExerciseSetting')
  //     WS.getConnection().off('class:clearExerciseAnswers')
  //     WS.getConnection().off('class:newTeacherAnswer')
  //   }
  // }, [id])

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
          {store.error}. Перейти до списку всіх груп: <Link to='/marathons'>Список марафонів</Link>
        </div>
      </Alert>
    )
  }

  if (!store.isLoading && !store.marathon) {
    return (
      <Alert color='danger'>
        <h4 className='alert-heading'>Класу не існує</h4>
        <div className='alert-body'>
          Марафону з ідентифікатором: {id} не існує. Перейти до списку всіх марафонів: <Link to='/marathons'>Список марафонів</Link>
        </div>
      </Alert>
    )
  }

  if (!store.isLoading && store.marathon) {
    return (
      <Fragment>
        <PersonalLessonView
          store={store}
          lessonId={lessonId}
        />
      </Fragment>
    )
  }
}

export default ClassDetail