import { useDispatch, useSelector } from "react-redux"

import Spinner from '@src/@core/components/spinner/Loading-spinner'
import { Alert, Col, Nav, NavItem, NavLink, Row, TabContent, TabPane } from "reactstrap"

import { Link, useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import { getLessonsTeacher } from "./store"
import { Calendar, Star, Users } from "react-feather"
import TeacherClasses from "./classes"
import CalendarComponent from "./schedule"
import TeacherInfoCard from "./TeacherInfoCard"
import TeacherFeedbacks from "./feedbacks"

const LessonsTeacherDetail = () => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.schoolAdminLessonsTeacherDetail)
  const { id } = useParams()
  const [activeTab, setActiveTab] = useState('1')

  // ** Get suer on mount
  useEffect(() => {
    dispatch(getLessonsTeacher(parseInt(id)))
  }, [id])

  if (store.isLoading) {
    return (
      <Spinner />
    )
  }

  if (!store.isLoading && !store.teacher) {
    return (
      <Alert color='danger'>
        <h4 className='alert-heading'>Групи не існує</h4>
        <div className='alert-body'>
          Вчителя з ідентифікатором: {id} не існує. Перейти до списку всіх груп: <Link to='/lessons/teachers'>Список вчителів</Link>
        </div>
      </Alert>
    )
  }

  if (!store.isLoading && store.teacher) {
    return (
      <div className='app-user-view'>
      <Row>
        <Col xl='3' lg='4' xs={{ order: 1 }} md={{ order: 0, size: 4 }}>
          <TeacherInfoCard teacher={store.teacher} />
        </Col>
        <Col xl='9' lg='8' xs={{ order: 0 }} md={{ order: 1, size: 8 }}>
          <Nav pills className='mb-2'>
            <NavItem>
              <NavLink active={activeTab === '1'} onClick={() => setActiveTab('1')}>
                <Calendar size={18} className='me-50' />
                <span className='fw-bold'>Графік занять</span>
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink active={activeTab === '2'} onClick={() => setActiveTab('2')}>
                <Users size={18} className='me-50' />
                <span className='fw-bold'>Класи</span>
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink active={activeTab === '3'} onClick={() => setActiveTab('3')}>
                <Star size={18} className='me-50' />
                <span className='fw-bold'>Відгуки</span>
              </NavLink>
            </NavItem>
          </Nav>
          <TabContent activeTab={activeTab}>
            <TabPane tabId='1'>
              <CalendarComponent teacher={store.teacher} />
            </TabPane>
            <TabPane tabId='2'>
              <TeacherClasses teacherId={store.teacher.id} />
            </TabPane>
            <TabPane tabId='3'>
              <TeacherFeedbacks teacherId={store.teacher.id} />
            </TabPane>
          </TabContent>
        </Col>
      </Row>
    </div>
    )
  }
}

export default LessonsTeacherDetail