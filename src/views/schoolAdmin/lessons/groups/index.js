import React, { useEffect } from 'react'
import { Nav, NavItem, NavLink, Card, CardBody } from 'reactstrap'

import '@styles/react/apps/app-users.scss'
import { useNavigate } from 'react-router-dom'
import Table from './list/table'
import { useDispatch, useSelector } from 'react-redux'
import { getLessonsGroups } from './store'

const LessonsGroupsList = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const store = useSelector((state) => state.schoolAdminLessonsGroups)

  useEffect(() => {
    dispatch(getLessonsGroups())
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
              <NavLink active={true}>Групи</NavLink>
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

export default LessonsGroupsList
