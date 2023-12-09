import { useDispatch, useSelector } from "react-redux"

import Spinner from '@src/@core/components/spinner/Loading-spinner'
import { Alert } from "reactstrap"
import { Link, useParams } from "react-router-dom"
import { Fragment, useEffect } from "react"
import { getClass } from "./store"
import PersonalLessonView from "./personalLesson"
import CoursesModal from "./coursesModal"
import GroupLessonView from "./groupLesson"
import WS from '../../../../@core/ws'
import { addAnswer } from "./store"


const ClassDetail = () => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.schoolAdminClass)
  const { id } = useParams()
  
  useEffect(() => {
    dispatch(getClass(parseInt(id)))
  }, [id])

  useEffect(() => {
    WS.getConnection().on('class:newUserAnswer', (data) => {
      
      if (parseInt(id) === parseInt(data.classId)) {
        console.log(data, id)
        dispatch(addAnswer(data))
      }
    })

    return () => {
      WS.getConnection().off('class:newUserAnswer')
    }
  }, [id])

  console.log(store)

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
          <PersonalLessonView  store={store} />
          <CoursesModal classId={store.class.id}/>
        </Fragment>
      )
    } else {
      return (
        <Fragment>
          <GroupLessonView  store={store} />
          <CoursesModal classId={store.class.id} />
        </Fragment>
      )
    }
  }
}

export default ClassDetail