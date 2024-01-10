import { Fragment, useEffect, useState } from "react" 
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams, Link } from 'react-router-dom'
import Spinner from '@src/@core/components/spinner/Loading-spinner'
import { Row, Col, Card, CardHeader, CardTitle, CardBody, Button, Alert, Nav, NavItem, NavLink, TabContent, TabPane } from 'reactstrap'

import '@styles/react/libs/editor/editor.scss'
import '@styles/base/plugins/forms/form-quill-editor.scss'
import '@styles/react/libs/react-select/_react-select.scss'
import '@styles/react/apps/app-users.scss'

import { getMarathons } from "./store";
import InfoCard from "./InfoCard"
import UsersTab from "./UsersTab"
import { UserCheck, Users } from "react-feather"
import TeachersTab from "./TeachersTab"
import UpdateModal from "./UpdateModal"

const SchoolAdminViewMarathons = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const store = useSelector((state) => state.schoolAdminMarathonsView)
  const { id } = useParams()

  const [activeTab, setActiveTab] = useState('members')
  const [isUpdateModalOpened, setIsUpdateModalOpened] = useState(false)

  // ** Get suer on mount
  useEffect(() => {
    dispatch(getMarathons(parseInt(id)))
  }, [dispatch])

  if (store.isLoading) {
    return (
      <div className='invoice-add-wrapper'>
        <Row className='invoice-add'>
          <Col xl={8} md={8} sm={12}>
            <Fragment>
              <Card className='invoice-preview-card'>
                <CardBody className='invoice-padding'>
                  <Spinner />
                </CardBody>
              </Card>
            </Fragment>
          </Col>
        </Row>
      </div>
    )
  }

  return store.data !== null && store.data !== undefined ? (
    <Fragment>
      <div className='app-user-view'>
        <Row>
          <Col xl='4' lg='5' xs={{ order: 1 }} md={{ order: 0, size: 5 }}>
            <InfoCard marathon={store.data} openUpdateModal={() => setIsUpdateModalOpened(true) }/>
          </Col>
          <Col xl='8' lg='7' xs={{ order: 0 }} md={{ order: 1, size: 7 }}>
            <Nav pills className='mb-2'>
              <NavLink active={activeTab === 'members'} onClick={() => setActiveTab('members')}>
                <Users size={18} className='me-50' />
                <span className='fw-bold'>Учасники</span>
              </NavLink>
              <NavLink active={activeTab === 'teachers'} onClick={() => setActiveTab('teachers')}>
                <UserCheck size={18} className='me-50' />
                <span className='fw-bold'>Вчителі</span>
              </NavLink>
            </Nav>
            <TabContent activeTab={activeTab}>
              <TabPane tabId='members'>
                <UsersTab marathonId={store.data ? store.data.id : null} />
              </TabPane>
              <TabPane tabId='teachers'>
                <TeachersTab marathonId={store.data ? store.data.id : null} />
              </TabPane>
            </TabContent>
          </Col>
        </Row>
      </div>
      <UpdateModal store={store} show={isUpdateModalOpened} closeModal={() => setIsUpdateModalOpened(false) } />
    </Fragment>
    
  ) : (
    <Alert color='danger'>
      <h4 className='alert-heading'>Марафону не існує</h4>
      <div className='alert-body'>
        Марафону з ідентифікатором: {id} не існує. Перейти на список всіх марафонів: <Link to='/marathons'>Список марафонів</Link>
      </div>
    </Alert>
  )
}

export default SchoolAdminViewMarathons