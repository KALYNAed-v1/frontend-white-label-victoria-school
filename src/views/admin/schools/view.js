// ** React Imports
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

// ** Store & Actions
import { getUser } from './store'
import { useSelector, useDispatch } from 'react-redux'

// ** Reactstrap Imports
import { Row, Col, Alert, Nav, NavItem, NavLink, TabContent, TabPane } from 'reactstrap'

// ** User View Components
// import UserTabs from './Tabs'
//import PlanCard from './PlanCard'
import UserInfoCard from './UserInfoCard'

// ** Styles
import '@styles/react/apps/app-users.scss'
import AdminSchoolsTeachers from './teachers'
import AdminSchoolsStudents from './students'
import AdminSchoolsPlans from './plans'
import AdminSchoolsAdmins from './admins'

const UserView = () => {
  // ** Store Vars
  const store = useSelector(state => state.adminSchools)
  const dispatch = useDispatch()

  // ** Hooks
  const { id } = useParams()

  // ** Get suer on mount
  useEffect(() => {
    dispatch(getUser(parseInt(id)))
  }, [dispatch])

  const [activeTab, setActiveTab] = useState('admins')

  // const toggleTab = tab => {
  //   if (active !== tab) {
  //     setActive(tab)
  //   }
  // }

  return store.selectedSchool !== null && store.selectedSchool !== undefined ? (
    <div className='app-user-view'>
      <Row>
        <Col xl='3' lg='4' xs={{ order: 1 }} md={{ order: 0, size: 4 }}>
          <UserInfoCard selectedSchool={store.selectedSchool} platformPlans={store.platformPlans} />
        </Col>
        <Col xl='9' lg='8' xs={{ order: 0 }} md={{ order: 1, size: 8 }}>
          <Nav pills className='mb-2'>
            <NavItem>
              <NavLink active={activeTab === 'admins'} onClick={() => setActiveTab('admins')}>Адміністратори</NavLink>
            </NavItem>
            <NavItem>
              <NavLink active={activeTab === 'teachers'} onClick={() => setActiveTab('teachers')}>Вчителі</NavLink>
            </NavItem>
            <NavItem>
              <NavLink active={activeTab === 'students'} onClick={() => setActiveTab('students')}>Студенти</NavLink>
            </NavItem>
            <NavItem>
              <NavLink active={activeTab === 'plans'} onClick={() => setActiveTab('plans')}>Тарифи</NavLink>
            </NavItem>
          </Nav>
          <TabContent activeTab={activeTab}>
            <TabPane tabId='admins'>
              <AdminSchoolsAdmins schoolId={id} />
            </TabPane>
            <TabPane tabId='teachers'>
              <AdminSchoolsTeachers schoolId={id} />
            </TabPane>
            <TabPane tabId='students'>
              <AdminSchoolsStudents schoolId={id} />
            </TabPane>
            <TabPane tabId='plans'>
              <AdminSchoolsPlans schoolId={id} />
            </TabPane>
          </TabContent>
        </Col>
      </Row>
    </div>
  ) : (
    <Alert color='danger'>
      <h4 className='alert-heading'>Школи не існує</h4>
      <div className='alert-body'>
        Школи з ідентифікатором: {id} не існує. Перейти на список всіх шкіл: <Link to='/schools'>Список шкіл</Link>
      </div>
    </Alert>
  )
}
export default UserView
