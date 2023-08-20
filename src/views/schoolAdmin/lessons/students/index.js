import React, { useEffect, useState } from 'react'
import { Nav, NavItem, NavLink, Card, CardBody } from 'reactstrap'

import '@styles/react/apps/app-users.scss'
import { useNavigate } from 'react-router-dom'
import Table from './list/table'
import { useDispatch, useSelector } from 'react-redux'
import { getLessonsStudents } from './store'

const LessonsStudentsList = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const store = useSelector((state) => state.schoolAdminLessonsStudents)

  useEffect(() => {
    dispatch(getLessonsStudents())
  }, [])

  return (
    <div className='app-user-list'>
      <Card>
        <CardBody>
          <Nav tabs>
            <NavItem>
              <NavLink active={true}>Учні</NavLink>
            </NavItem>
            <NavItem>
              <NavLink onClick={() => navigate('/lessons/groups')}>Групи</NavLink>
            </NavItem>
            <NavItem>
              <NavLink onClick={() => navigate('/lessons/teachers')}>Вчителі</NavLink>
            </NavItem>
          </Nav>
        </CardBody>
        <Table store={store} />
      </Card>
    </div>
  )
}

export default LessonsStudentsList
