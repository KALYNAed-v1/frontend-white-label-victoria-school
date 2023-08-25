import { useDispatch, useSelector } from "react-redux"

import Spinner from '@src/@core/components/spinner/Loading-spinner'
import { Alert, Col, Nav, NavItem, NavLink, Row, TabContent, TabPane } from "reactstrap"
import StudentInfoCard from "./StudentInfoCard"
import { Link, useParams } from "react-router-dom"
import { Fragment, useEffect, useState } from "react"
import { getLessonsStudent } from "./store"
import { Calendar } from "react-feather"

import CalendarComponent from "./schedule"
import StudentsClasses from './classes'

const LessonsStudentsDetail = () => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.schoolAdminLessonsStudentsDetail)
  const { id } = useParams()
  const [activeTab, setActiveTab] = useState('1')
  const [isEditModalOpened, setEditModalOpened] = useState(false)

  // ** Get suer on mount
  useEffect(() => {
    dispatch(getLessonsStudent(parseInt(id)))
  }, [id])

  if (store.isLoading) {
    return (
      <Spinner />
    )
  }

  if (!store.isLoading && !store.student) {
    return (
      <Alert color='danger'>
        <h4 className='alert-heading'>Студента не існує</h4>
        <div className='alert-body'>
          Студента з ідентифікатором: {id} не існує. Перейти до списку всіх груп: <Link to='/lessons/students'>Список студентів</Link>
        </div>
      </Alert>
    )
  }

  console.log(store.student)

  if (!store.isLoading && store.student) {
    return (
      <Fragment>
        <div className='app-user-view'>
          <Row>
            <Col xl='3' lg='4' xs={{ order: 1 }} md={{ order: 0, size: 4 }}>
              <StudentInfoCard student={store.student} openEditModal={() => setEditModalOpened(true)} />
            </Col>
            <Col xl='9' lg='8' xs={{ order: 0 }} md={{ order: 1, size: 8 }}>
              <StudentsClasses studentId={store.student.id} />
            </Col>
          </Row>
        </div>
        {/* <EditGroupModal
          show={isEditModalOpened}
          closeModal={() => setEditModalOpened(false)}
          store={store}
        /> */}
      </Fragment>
    )
  }
}

export default LessonsStudentsDetail