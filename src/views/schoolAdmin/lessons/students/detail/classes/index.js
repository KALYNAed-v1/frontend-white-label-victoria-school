import { useDispatch, useSelector } from "react-redux"
import { deleteLessonsStudentsDetailClasses, getLessonsStudentsDetailClasses } from "./store"
import { Fragment, useEffect, useState } from "react"
import { TabContent, TabPane, Nav, NavItem, NavLink, Card, CardBody, CardTitle, Button, UncontrolledButtonDropdown, DropdownToggle, DropdownMenu, DropdownItem } from 'reactstrap'
import { PlusCircle } from "react-feather"

import Avatar from '@components/avatar'
import Calendar from "./schedule"
import CreateClassModal from "./CreateClassModal"


const StudentsClasses = ({ studentId }) => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.schoolAdminLessonsStudentsDetailClasses)
  const [showModal, setShowModal] = useState(false)
  const [isCreateModalOpened, setIsCreateModalOpened] = useState(false)

  useEffect(() => {
    dispatch(getLessonsStudentsDetailClasses(studentId))
  }, [studentId])

  const [active, setActive] = useState(0)

  const toggleTab = tab => {
    if (active !== tab) {
      setActive(tab)
    }
  }

  const renderTeacherAvatar = (teacher) => {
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
                  <p className='fw-bolder mb-0'>{schoolClass.teacher.firstName} {schoolClass.teacher.lastName}</p>
                  <span>{schoolClass.teacher.email}</span>
                </div>
                <div className='mt-50 mt-sm-0'>
                  <Button outline className='btn-icon me-50'>
                    Увійти в клас
                  </Button>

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
                <Calendar />
            </TabPane>
          )
        })}
      </TabContent>
      <CreateClassModal studentId={studentId} show={isCreateModalOpened} closeCreateModal={() => setIsCreateModalOpened(false)} />
    </Fragment>
    
  )
}

export default StudentsClasses
