import { useDispatch, useSelector } from "react-redux"

import Spinner from '@src/@core/components/spinner/Loading-spinner'
import { Alert, Col, Nav, NavItem, NavLink, Row, TabContent, TabPane } from "reactstrap"
import { Link, useParams } from "react-router-dom"
import { Fragment, useEffect, useState } from "react"
import WS from '../../../../@core/ws'
import { getClass } from "./store"
import PersonalLessonView from "./personalLesson"
import GroupLessonView from "./groupLesson"
import CoursesModal from "./coursesModal"


const ClassDetail = () => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.studentClass)
  const { id } = useParams()
  
  useEffect(() => {
    dispatch(getClass(parseInt(id)))
  }, [id])

  useEffect(() => {
    WS.getConnection().on('class:courseChanged', () => {
      dispatch(getClass(parseInt(id)))
    })

    return () => {
      WS.getConnection().off('class:courseChanged')
    }
  }, [id])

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
          <PersonalLessonView store={store} />
          <CoursesModal classId={store.class.id}/>
        </Fragment>
      )
    } else {
      return (
        <Fragment>
          <GroupLessonView store={store} />
          <CoursesModal classId={store.class.id}/>
        </Fragment>
      )
    }
    
  }
}

export default ClassDetail