import React, { useEffect } from 'react'
import { Nav, NavItem, NavLink, Card, CardBody } from 'reactstrap'

import '@styles/react/apps/app-users.scss'
import { useNavigate } from 'react-router-dom'
import Table from './list/table'
import { useDispatch, useSelector } from 'react-redux'
import { getLessonsTeachers } from './store'

const LessonsTeachersList = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const store = useSelector((state) => state.schoolAdminLessonsTeachers)

  useEffect(() => {
    dispatch(getLessonsTeachers())
  }, [])

  return (
    <div className='app-user-list'>
      <Card>
        <CardBody>
          <Nav tabs>
            <NavItem>
              <NavLink onClick={() => navigate('/lessons/students')}>Учні</NavLink>
            </NavItem>
            <NavItem>
              <NavLink onClick={() => navigate('/lessons/groups')}>Групи</NavLink>
            </NavItem>
            <NavItem>
              <NavLink active={true}>Вчителі</NavLink>
            </NavItem>
          </Nav>
        </CardBody>
        <Table store={store} />
      </Card>
    </div>
  )
}

export default LessonsTeachersList
