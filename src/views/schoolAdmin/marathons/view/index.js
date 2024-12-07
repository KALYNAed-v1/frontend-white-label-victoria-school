import { Fragment, useEffect, useState } from "react" 
import { useDispatch, useSelector } from 'react-redux'
import { useParams, Link } from 'react-router-dom'
import { Row, Col, Card, CardBody, Alert, Nav, NavLink, TabContent, TabPane } from 'reactstrap'

import Spinner from '@src/@core/components/spinner/Loading-spinner'

import '@styles/react/libs/editor/editor.scss'
import '@styles/base/plugins/forms/form-quill-editor.scss'
import '@styles/react/libs/react-select/_react-select.scss'
import '@styles/react/apps/app-users.scss'

import { getMarathons } from "./store"

import GeneralTab from "./GeneralTab"
import UsersTab from "./UsersTab"
import TeachersTab from "./TeachersTab"
import CoursesTab from "./CoursesTab"
import EventsTab from "./EventsTab"


const SchoolAdminViewMarathons = () => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.schoolAdminMarathonsView)
  const { id } = useParams()

  const [activeTab, setActiveTab] = useState('general')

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
          <Col xs={12}>
            <Nav pills className='mb-2'>
              <NavLink active={activeTab === 'general'} onClick={() => setActiveTab('general')}>
                <span className='fw-bold'>Основна інформація</span>
              </NavLink>
              <NavLink active={activeTab === 'courses'} onClick={() => setActiveTab('courses')}>
                <span className='fw-bold'>Матеріали</span>
              </NavLink>
              <NavLink active={activeTab === 'members'} onClick={() => setActiveTab('members')}>
                <span className='fw-bold'>Учасники</span>
              </NavLink>
              <NavLink active={activeTab === 'teachers'} onClick={() => setActiveTab('teachers')}>
                <span className='fw-bold'>Вчителі</span>
              </NavLink>
              <NavLink active={activeTab === 'events'} onClick={() => setActiveTab('events')}>
                <span className='fw-bold'>Події</span>
              </NavLink>
            </Nav>
            <TabContent activeTab={activeTab}>
              <TabPane tabId='general'>
                <GeneralTab store={store} />
              </TabPane>
              <TabPane tabId='members'>
                <UsersTab marathonId={store.data ? store.data.id : null} />
              </TabPane>
              <TabPane tabId='teachers'>
                <TeachersTab marathonId={store.data ? store.data.id : null} />
              </TabPane>
              <TabPane tabId='courses'>
                <CoursesTab marathonId={store.data ? store.data.id : null} />
              </TabPane>
              <TabPane tabId='events'>
                <EventsTab marathonId={store.data ? store.data.id : null} />
              </TabPane>
            </TabContent>
          </Col>
        </Row>
      </div>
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