import { Fragment, useEffect, useState } from "react"

import { useDispatch, useSelector } from "react-redux"
import { useParams, Link, useNavigate, useLocation} from "react-router-dom"

import { Alert, Row, Col, Button } from "reactstrap"

import Spinner from '@src/@core/components/spinner/Loading-spinner'

import { getMarathonWithLesson } from "./store"
import GroupMarathonView from "./groupMarathon"
import { ArrowLeft } from "react-feather"
import ExerciseCommentsModal from "./exerciseCommentsModal"

const HomeworkDetail = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  
  const store = useSelector((state) => state.schoolAdminMarathonsMyLesson)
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

  if (!store.isLoading && !store.marathon) {
    return (
      <Alert color='danger'>
        <h4 className='alert-heading'>Класу не існує</h4>
        <div className='alert-body'>
          Марафону з ідентифікатором: {id} не існує. Перейти до списку: <Link to='/marathons-my'>Список класів</Link>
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
              navigate(`/marathons-my`)
            }}>
              <ArrowLeft size={16} />
            </Button.Ripple>
          </Col>
        </Row>
        <GroupMarathonView
          store={store}
          openExerciseCommentsModal={setSelectedExerciseComments}
        />
        <ExerciseCommentsModal
          receiverId={store.selectedGroupUser}
          marathonId={store.marathon.id}
          exerciseId={selectedExerciseComments}
          closeModal={() => setSelectedExerciseComments(null)}
        />
      </Fragment>
    )
  }
}

export default HomeworkDetail
