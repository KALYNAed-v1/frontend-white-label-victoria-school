import { useDispatch, useSelector } from "react-redux"
import { deleteLessonsStudentsDetailClasses, getLessonsStudentsDetailClasses } from "./store"
import { Fragment, useEffect, useState } from "react"
import { TabContent, TabPane, Nav, NavItem, NavLink, Card, CardBody, CardTitle, Button, UncontrolledButtonDropdown, DropdownToggle, DropdownMenu, DropdownItem, Row, Col, Progress } from 'reactstrap'
import { PlusCircle } from "react-feather"
import moment from 'moment'

import Avatar from '@components/avatar'
import Calendar from "./schedule"
import CreateClassModal from "./CreateClassModal"
import ChangeTeacherModal from "./ChangeTeacherModal"
import ChangeClassNameModal from "./ChangeClassNameModal"
import ChangePlanModal from "./ChangePlanModal"
import ClassMarks from "./marks"


const StudentsClasses = ({ studentId }) => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.schoolAdminLessonsStudentsDetailClasses)
  const userStore = useSelector((state) => state.schoolAdminLessonsStudentsDetail)
  const { school } = useSelector(state => state.auth)
  const [showModal, setShowModal] = useState(false)
  const [isCreateModalOpened, setIsCreateModalOpened] = useState(false)
  const [selectedClassToChangeTeacher, setSelectedClassTochangeTeacher] = useState(null)
  const [selectedClassToChangeName, setSelectedClassToChangeName] = useState(null)
  const [selectedClassToChangePlan, setSelectedClassToChangePlan] = useState(null)

  useEffect(() => {
    dispatch(getLessonsStudentsDetailClasses(studentId))
  }, [studentId])

  const [active, setActive] = useState(0)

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
                  <span>Всі невикористані уроки не переносяться</span>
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
                
              </Col>
            </Row>
          </CardBody>
        </Card>
      </Fragment>
    )
  }

  const renderTeacherAvatar = (teacher) => {
    if (teacher) {
      if (teacher && teacher.avatar) {
        return (
          <img
            height='38'
            width='38'
            alt='user-avatar'
            src={teacher.avatar.originalUrl}
            className='img-fluid rounded me-1'
          />
        )
      } else {
        return (
          <Avatar
            initials
            color={'light-primary'}
            className='rounded me-1'
            content={`${teacher.firstName} ${teacher.lastName}`}
            contentStyles={{
              borderRadius: 0,
              fontSize: 'calc(18px)',
              width: '100%',
              height: '100%'
            }}
            style={{
              height: '38px',
              width: '38px'
            }}
          />
        )
      }
    } else {
      return (
        <Avatar
          initials
          color={'light-primary'}
          className='rounded me-1'
          content={`Не назначений`}
          contentStyles={{
            borderRadius: 0,
            fontSize: 'calc(18px)',
            width: '100%',
            height: '100%'
          }}
          style={{
            height: '38px',
            width: '38px'
          }}
        />
      )
    }
    
  }

  const renderTeacher = (schoolClass) => {
    return (
      <Card>
        <CardBody>
          <CardTitle className='mb-75'>Вчитель</CardTitle>
            <div className='d-flex mt-2'>
              <div className='flex-shrink-0'>
                {renderTeacherAvatar(schoolClass.teacher)}
              </div>
              <div className='d-flex align-item-center justify-content-between flex-grow-1'>
                <div className='me-1'>
                  <p className='fw-bolder mb-0'>{`${schoolClass.teacher ? schoolClass.teacher.firstName + ' ' + schoolClass.teacher.lastName : '(Відсутній)'}`}</p>
                  <span>{schoolClass.teacher ? schoolClass.teacher.email : 'N/A'}</span>
                </div>
                <div className='mt-50 mt-sm-0'>
                  {
                    schoolClass.type === 'personal' && (
                      <UncontrolledButtonDropdown>
                        <DropdownToggle outline className='dropdown-toggle-split' color='secondary' caret>
                          Дії
                        </DropdownToggle>
                        <DropdownMenu>
                          <DropdownItem
                            tag='a'
                            onClick={() => {
                              setSelectedClassTochangeTeacher(schoolClass.id)
                            }}
                          >
                            Змінити вчителя
                          </DropdownItem>

                          {school.plansType !== 0 && (
                            <DropdownItem
                              tag='a'
                              onClick={() => {
                                setSelectedClassToChangePlan(schoolClass)
                              }}
                            >
                              Змінити тариф
                            </DropdownItem>
                          )}
                          <DropdownItem
                            tag='a'
                            onClick={() => {
                              setSelectedClassToChangeName(schoolClass)
                            }}
                          >
                            Змінити назву класу
                          </DropdownItem>
                          <DropdownItem
                            tag='a'
                            onClick={() => {
                              dispatch(deleteLessonsStudentsDetailClasses({
                                id: schoolClass.id,
                                userId: studentId
                              }))
                            }}
                          >
                            Видалити клас
                          </DropdownItem>
                        </DropdownMenu>
                      </UncontrolledButtonDropdown>
                    )
                  }
                  
                </div>
              </div>
            </div>
        </CardBody>
      </Card>
    )
  }

  return (
    <Fragment>
      <Nav tabs>
        {store.data.map((item, i) => {
          return (
            <NavItem>
              <NavLink
                active={active === i}
                onClick={() => {
                  toggleTab(i)
                }}
              >
                {item.name}
              </NavLink>
            </NavItem>
          )
        })}
        <NavItem>
          <NavLink
            active={false}
            onClick={() => {
              setIsCreateModalOpened(true)
            }}
          >
            <PlusCircle size={14} />
            Новий клас
          </NavLink>
        </NavItem>
      </Nav>
      <TabContent className='py-50' activeTab={active}>
        {store.data.map((item, i) => {
          return (
            <TabPane tabId={i}>
                {renderTeacher(item)}
                {
                  school.plansType !== 0 ? userStore.student.plans.filter(
                    plan => plan.schoolPlanId === item.schoolPlanId && plan.schoolPlanDurationId === item.schoolPlanDurationId
                  ).map(plan => renderPlan(plan)) : null
                }
                <Calendar userId={userStore.student.id} classId={item.id} />
                <ClassMarks userId={userStore.student.id} classId={item.id} />
            </TabPane>
          )
        })}
      </TabContent>
      <CreateClassModal studentId={studentId} show={isCreateModalOpened} closeCreateModal={() => setIsCreateModalOpened(false)} />
      <ChangeTeacherModal store={store} studentId={studentId} selectedClass={selectedClassToChangeTeacher} show={selectedClassToChangeTeacher !== null} closeModal={() => setSelectedClassTochangeTeacher(null)} />
      <ChangeClassNameModal studentId={studentId} selectedClass={selectedClassToChangeName} show={selectedClassToChangeName !== null} closeModal={() => setSelectedClassToChangeName(null)} />
      <ChangePlanModal store={store} studentId={studentId} selectedClass={selectedClassToChangePlan} show={selectedClassToChangePlan !== null} closeModal={() => setSelectedClassToChangePlan(null)} />
    </Fragment>
    
  )
}

export default StudentsClasses
