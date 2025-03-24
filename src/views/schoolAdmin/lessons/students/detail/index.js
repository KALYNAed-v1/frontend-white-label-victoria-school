import moment from 'moment'
import { useDispatch, useSelector } from "react-redux"

import Spinner from '@src/@core/components/spinner/Loading-spinner'
import { Alert, Col, Nav, NavItem, NavLink, Row, TabContent, TabPane, Button, Card, CardBody, Progress } from "reactstrap"
import StudentInfoCard from "./StudentInfoCard"
import { Link, useParams } from "react-router-dom"
import toast from 'react-hot-toast'
import { Fragment, useEffect, useState } from "react"
import { getLessonsStudent } from "./store"
import StudentsClasses from './classes'

import SetSchoolPlanModal from './setSchoolPlanModal'
import ChargeOffSchoolPlanModal from './chargeOffSchoolPlanModal'

import useApi from '@src/api'
import StudentPlansHistory from './plansHistory'
import StudentDocuments from './documents'

const LessonsStudentsDetail = () => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.schoolAdminLessonsStudentsDetail)
  const { school } = useSelector(state => state.auth)
  
  const { id } = useParams()
  const [activeTab, setActiveTab] = useState('classes')
  const [isEditModalOpened, setEditModalOpened] = useState(false)
  const [isSetPlanModalOpened, setIsSetPlanModalOpened] = useState(false)
  const [chargeOffPlan, setChargeOffPlan] = useState(null)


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

  const renderPlan = (plan) => {
    return (
      <Fragment>
        <Card>
          <CardBody className='my-2 py-25'>
            <Row>
              <Col md='6'>
                <div className={plan.isUsing ? 'pb-50' : 'mb-2 pb-50'}>
                  <h5>
                    {plan.plan.name || ''}
                  </h5>
                  <span>{plan.plan.description || ''}</span>
                </div>
                {
                  plan.isUsing && (
                    <div className='mb-2 pb-50'>
                      <h5 className='text-success'>
                          Використовується в класі
                      </h5>
                    </div>
                  )
                }
                
                <div className='pb-50'>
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
                        dispatch(getLessonsStudent(id))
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

                { plan.isCanBeDeleted && (<Button
                  color='danger'
                  onClick={() => {
                    useApi
                      .schoolAdminStudentDeleteSchoolPlan(id, plan.pack.id)
                      .then(res => {
                        dispatch(getLessonsStudent(id))
                      })
                      .catch(err => {
                        toast.error(err.response.data.message || err, {
                          duration: 5000
                        })
                      })
                  }}
                  style={{ marginBottom: '20px', marginLeft: '10px' }}
                >Видалити</Button>) }
              </Col>
            </Row>
          </CardBody>
        </Card>
      </Fragment>
    )
  }

  if (!store.isLoading && store.student) {
    return (
      <Fragment>
        <div className='app-user-view'>
          <Row>
            <Col xl='3' lg='4' xs={{ order: 1 }} md={{ order: 0, size: 4 }}>
              <StudentInfoCard student={store.student} openEditModal={() => setEditModalOpened(true)} />
            </Col>
            <Col xl='9' lg='8' xs={{ order: 0 }} md={{ order: 1, size: 8 }}>
            <Nav pills className='mb-2'>
              <NavItem>
                <NavLink active={activeTab === 'classes'} onClick={() => setActiveTab('classes')}>Класи</NavLink>
              </NavItem>

              {
                school.plansType !== 0 && (
                  <NavItem>
                    <NavLink active={activeTab === 'plans'} onClick={() => setActiveTab('plans')}>Пакети уроків</NavLink>
                  </NavItem>
                )
              }

              {
                school.plansType !== 0 && (
                  <NavItem>
                    <NavLink active={activeTab === 'plansHistory'} onClick={() => setActiveTab('plansHistory')}>Історія нарахувань</NavLink>
                  </NavItem>
                )
              }

              <NavItem>
                <NavLink active={activeTab === 'documents'} onClick={() => setActiveTab('documents')}>Документи</NavLink>
              </NavItem>
              
            </Nav>
            <TabContent activeTab={activeTab}>
              <TabPane tabId='classes'>
                <StudentsClasses studentId={store.student.id} />
              </TabPane>
              {
                school.plansType !== 0 && (
                  <TabPane tabId='plans'>
                    <Button color='primary' outline onClick={() => setIsSetPlanModalOpened(true)} style={{ marginBottom: '20px' }}>Додати тариф</Button>
                    {store.student.plans.map(plan => renderPlan(plan))}
                  </TabPane>
                )
              }

            <TabPane tabId='plansHistory'>
              <StudentPlansHistory studentId={store.student.id} />
            </TabPane>

            <TabPane tabId='documents'>
              <StudentDocuments userId={store.student.id} />
            </TabPane>
            </TabContent>
            
              
            </Col>
          </Row>
        </div>
        <SetSchoolPlanModal
          show={isSetPlanModalOpened}
          closeModal={() => { setIsSetPlanModalOpened(false) }}
          studentId={store.student ? store.student.id : null }
        />
        <ChargeOffSchoolPlanModal
          show={chargeOffPlan !== null}
          closeModal={() => { setChargeOffPlan(null) }}
          studentId={store.student ? store.student.id : null }
          chargeOffPlan={chargeOffPlan}
        />
      </Fragment>
    )
  }
}

export default LessonsStudentsDetail