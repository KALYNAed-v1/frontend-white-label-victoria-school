import { useDispatch, useSelector } from "react-redux"

import Spinner from '@src/@core/components/spinner/Loading-spinner'
import { Alert, Button, Col, Row,  } from "reactstrap"
import { Link, useParams, useLocation, useNavigate } from "react-router-dom"
import { Fragment, useEffect, useState } from "react"
import { getMarathonWithLesson } from "./store"
import PersonalLessonView from "./personalLesson"
import { ArrowLeft } from "react-feather"
import ExerciseCommentsModal from "./exerciseCommentsModal"


const ClassDetail = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const store = useSelector((state) => state.studentMarathonLesson)
  const [selectedExerciseComments, setSelectedExerciseComments] = useState(null)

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

  if (store.isLoading) {
    return (
      <Spinner />
    )
  }

  if (store.error) {
    return (
      <Alert color='danger'>
        <h4 className='alert-heading'>Марафону не існує</h4>
        <div className='alert-body'>
          {store.error}. Перейти до списку всіх марафонів: <Link to='/marathons'>Список марафонів</Link>
        </div>
      </Alert>
    )
  }

  if (!store.isLoading && !store.marathon) {
    return (
      <Alert color='danger'>
        <h4 className='alert-heading'>Марафону не існує</h4>
        <div className='alert-body'>
          Марафону з ідентифікатором: {id} не існує. Перейти до списку всіх марафонів: <Link to='/marathons'>Список марафонів</Link>
        </div>
      </Alert>
    )
  }

  if (!store.isLoading && store.marathon) {
    return (
      <Fragment>
        <Row className='mb-1'>
          <Col xs={12}>
            <Button.Ripple className='btn-icon' outline color='primary' onClick={() => {
              navigate(`/marathons/${id}`)
            }}>
              <ArrowLeft size={16} />
            </Button.Ripple>
          </Col>
        </Row>
        <PersonalLessonView
          store={store}
          lessonId={lessonId}
          openExerciseCommentsModal={setSelectedExerciseComments}
        />
        <ExerciseCommentsModal receiverId={null} marathonId={store.marathon.id} lessonId={lessonId} exerciseId={selectedExerciseComments} closeModal={() => setSelectedExerciseComments(null)} />
      </Fragment>
    )
  }
}

export default ClassDetail