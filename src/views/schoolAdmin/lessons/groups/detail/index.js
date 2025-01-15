import { useDispatch, useSelector } from "react-redux"

import Spinner from '@src/@core/components/spinner/Loading-spinner'
import { Alert, Col, Nav, NavItem, NavLink, Row, TabContent, TabPane } from "reactstrap"
import GroupInfoCard from "./GroupInfoCard"
import { Link, useParams } from "react-router-dom"
import { Fragment, useEffect, useState } from "react"
import { getLessonsGroup } from "./store"
import { Calendar, Star, UserCheck, Users } from "react-feather"
import GroupsStudents from "./students"
import Marks from "./marks"
import CalendarComponent from "./schedule"
import EditGroupModal from "./EditGroupModal"
import Visits from "./visits"

const LessonsGroupsDetail = () => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.schoolAdminLessonsGroupsDetail)
  const { id } = useParams()
  const [activeTab, setActiveTab] = useState('1')
  const [isEditModalOpened, setEditModalOpened] = useState(false)

  // ** Get suer on mount
  useEffect(() => {
    dispatch(getLessonsGroup(parseInt(id)))
  }, [id])

  if (store.isLoading) {
    return (
      <Spinner />
    )
  }

  if (!store.isLoading && !store.group) {
    return (
      <Alert color='danger'>
        <h4 className='alert-heading'>Групи не існує</h4>
        <div className='alert-body'>
          Групи з ідентифікатором: {id} не існує. Перейти до списку всіх груп: <Link to='/lessons/groups'>Список груп</Link>
        </div>
      </Alert>
    )
  }

  console.log(store.group)

  if (!store.isLoading && store.group) {
    return (
      <Fragment>
        <div className='app-user-view'>
          <Row>
            <Col xl='3' lg='4' xs={{ order: 1 }} md={{ order: 0, size: 4 }}>
              <GroupInfoCard group={store.group} openEditModal={() => setEditModalOpened(true)} />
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
                    <span className='fw-bold'>Студенти</span>
                  </NavLink>
                </NavItem>
                <NavItem>
                  <NavLink active={activeTab === '3'} onClick={() => setActiveTab('3')}>
                    <UserCheck size={18} className='me-50' />
                    <span className='fw-bold'>Відвідуваність</span>
                  </NavLink>
                </NavItem>
                <NavItem>
                  <NavLink active={activeTab === '4'} onClick={() => setActiveTab('4')}>
                    <Star size={18} className='me-50' />
                    <span className='fw-bold'>Оцінки</span>
                  </NavLink>
                </NavItem>
              </Nav>
              <TabContent activeTab={activeTab}>
                <TabPane tabId='1'>
                  <CalendarComponent groupId={store.group?.id} />
                </TabPane>
                <TabPane tabId='2'>
                  <GroupsStudents groupId={store.group.id} />
                </TabPane>
                <TabPane tabId='3'>
                  <Visits groupId={store.group.id} />
                </TabPane>
                <TabPane tabId='4'>
                  <Marks groupId={store.group.id} />
                </TabPane>
              </TabContent>
            </Col>
          </Row>
        </div>
        <EditGroupModal
          show={isEditModalOpened}
          closeModal={() => setEditModalOpened(false)}
          store={store}
        />
      </Fragment>
    )
  }
}

export default LessonsGroupsDetail