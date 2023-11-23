// ** React Imports
import moment from 'moment'
import { Fragment, useEffect, useState } from 'react'
import { useParams, Link, NavLink } from 'react-router-dom'

// ** Store & Actions
import { getUser } from './store'
import { useSelector, useDispatch } from 'react-redux'

// ** Reactstrap Imports
import { Row, Col, Alert, Card, CardBody, Nav, NavItem, Badge, Progress, Button, TabContent, TabPane } from 'reactstrap'

// ** User View Components
// import UserTabs from './Tabs'
//import PlanCard from './PlanCard'
import UserInfoCard from './UserInfoCard'

import toast from 'react-hot-toast'
import useApi from '@src/api'

// ** Styles
import '@styles/react/apps/app-users.scss'
import SetSchoolPlanModal from './setSchoolPlanModal'
import ChargeOffSchoolPlanModal from './chargeOffSchoolPlanModal'

const UserView = () => {
  // ** Store Vars
  const store = useSelector(state => state.schoolAdminStudents)
  const [isSetPlanModalOpened, setIsSetPlanModalOpened] = useState(false)
  const [chargeOffPlan, setChargeOffPlan] = useState(null)
  const dispatch = useDispatch()

  // ** Hooks
  const { id } = useParams()

  // ** Get suer on mount
  useEffect(() => {
    dispatch(getUser(parseInt(id)))
  }, [dispatch])

  const [active, setActive] = useState('plans')

  const toggleTab = tab => {
    if (active !== tab) {
      setActive(tab)
    }
  }

  const renderPlan = (plan) => {
    return (
      <Fragment>
        <Card>
          <CardBody className='my-2 py-25'>
            <Row>
              <Col md='6'>
                <div className='mb-2 pb-50'>
                  <h5>
                    {plan.plan.name || ''}
                  </h5>
                  <span>{plan.plan.description || ''}</span>
                </div>
                <div className='mb-2 pb-50'>
                  <h5>Активний до {moment(plan.expiredAt).format('DD.MM.YYYY')}</h5>
                  <span></span>
                </div>
                <div className='mb-2 mb-md-1'>
                  <h5>
                  {plan.pack.amount} {'UAH '}
                  </h5>
                  <span>В пакет входить {plan.pack.count} уроків</span>
                </div>
              </Col>
              <Col md='6'>
                <div className='plan-statistics pt-1'>
                  <div className='d-flex justify-content-between'>
                    <h5 className='fw-bolder'>Залишилось уроків</h5>
                    <h5 className='fw-bolder'>{plan.count || ''} із {plan.pack.count}</h5>
                  </div>
                  <Progress className='mb-50' value={plan.count / plan.pack.count * 100} />
                </div>
              </Col>
              <Col xs={12}>
                <Button
                  color='primary'
                  outline
                  onClick={() => {
                    useApi
                      .schoolAdminStudentSetSchoolPlan(id, plan.pack.id)
                      .then(res => {
                        dispatch(getUser(id))
                      })
                      .catch(err => {
                        toast.error(err.response.data.message || err, {
                          duration: 5000
                        })
                      })
                  }}
                  style={{ marginBottom: '20px' }}
                >Продовжити тариф</Button>

                <Button
                  color='primary'
                  outline
                  onClick={() => {
                    setChargeOffPlan(plan.pack.id)
                  }}
                  style={{ marginBottom: '20px', marginLeft: '10px' }}
                >Списати урок</Button>
              </Col>
            </Row>
          </CardBody>
        </Card>
      </Fragment>
    )
  }

  return store.selectedUser !== null && store.selectedUser !== undefined ? (
    <Fragment>
      <div className='app-user-view'>
        <Row>
          <Col xl='4' lg='5' xs={{ order: 1 }} md={{ order: 0, size: 5 }}>
            <UserInfoCard selectedUser={store.selectedUser} />
          </Col>
          <Col xl='8' lg='7' xs={{ order: 0 }} md={{ order: 1, size: 7 }}>
            <Nav pills className='mb-2'>
              <NavItem>
                <NavLink>Активні тарифи</NavLink>
              </NavItem>
            </Nav>
            <TabContent activeTab={active}>
              <TabPane tabId='plans'>
                <Button color='primary' outline onClick={() => setIsSetPlanModalOpened(true)} style={{ marginBottom: '20px' }}>Додати тариф</Button>
                {store.selectedUser.plans.map(plan => renderPlan(plan))}
              </TabPane>
            </TabContent>
          </Col>
        </Row>
      </div>
      <SetSchoolPlanModal
        show={isSetPlanModalOpened}
        closeModal={() => { setIsSetPlanModalOpened(false) }}
        studentId={store.selectedUser ? store.selectedUser.id : null }
      />
      <ChargeOffSchoolPlanModal
        show={chargeOffPlan !== null}
        closeModal={() => { setChargeOffPlan(null) }}
        studentId={store.selectedUser ? store.selectedUser.id : null }
        chargeOffPlan={chargeOffPlan}
      />
    </Fragment>
    
  ) : (
    <Alert color='danger'>
      <h4 className='alert-heading'>Користувача не існує</h4>
      <div className='alert-body'>
        Користувача з ідентифікатором: {id} не існує. Перейти на список всіх користувачів: <Link to='/users/students'>Список користувачів</Link>
      </div>
    </Alert>
  )
}
export default UserView
