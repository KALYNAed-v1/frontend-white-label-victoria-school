import React, { useEffect, useState } from 'react'
import { Nav, NavItem, NavLink, Card, CardBody } from 'reactstrap'

import '@styles/react/apps/app-users.scss'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import Table from './list/table'
import { useDispatch, useSelector } from 'react-redux'
import { changeParams, getLessonsStudents } from './store'

const LessonsStudentsList = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const store = useSelector((state) => state.schoolAdminLessonsStudents)
  const search = useLocation().search;
  const status = new URLSearchParams(search).get('status');

  useEffect(() => {
    if (status) {
      dispatch(changeParams({ status }))
    }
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
