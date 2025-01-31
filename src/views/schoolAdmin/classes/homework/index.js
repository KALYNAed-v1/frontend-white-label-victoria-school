import { Fragment, useEffect, useState } from "react"

import { useDispatch, useSelector } from "react-redux"
import { useParams, Link, useNavigate} from "react-router-dom"

import { Alert, Row, Col, Button } from "reactstrap"

import Spinner from '@src/@core/components/spinner/Loading-spinner'

import WS from '../../../../@core/ws'

import { addAnswer, getHomework } from "./store"
import PersonalHomeworkView from "./personalHomework"
import GroupHomeworkView from "./groupHomework"
import { ArrowLeft } from "react-feather"
import ExerciseCommentsModal from "./exerciseCommentsModal"

const HomeworkDetail = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  
  const store = useSelector((state) => state.schoolAdminClassHomework)
  const [selectedExerciseComments, setSelectedExerciseComments] = useState(null)

  const { classId, homeworkId } = useParams()
  
  useEffect(() => {
    dispatch(getHomework({
      classId: parseInt(classId),
      homeworkId: parseInt(homeworkId),
    }))
  }, [classId, homeworkId])

  useEffect(() => {
    WS.getConnection().on('class:newUserAnswer', (data) => {
      if (parseInt(classId) === parseInt(data.classId)) {
        dispatch(addAnswer(data))
      }
    })

    return () => {
      WS.getConnection().off('class:newUserAnswer')
    }
  }, [classId, homeworkId])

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
          <PersonalHomeworkView store={store} homeworkId={homeworkId} openExerciseCommentsModal={setSelectedExerciseComments} />
          <ExerciseCommentsModal receiverId={store.class.userId} classId={store.class.id} exerciseId={selectedExerciseComments} closeModal={() => setSelectedExerciseComments(null)} />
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
          <GroupHomeworkView store={store} homeworkId={homeworkId} openExerciseCommentsModal={setSelectedExerciseComments} />
          <ExerciseCommentsModal receiverId={store.selectedGroupUser} classId={store.class.id} exerciseId={selectedExerciseComments} closeModal={() => setSelectedExerciseComments(null)} />
        </Fragment>
      )
    }
  }
}

export default HomeworkDetail
