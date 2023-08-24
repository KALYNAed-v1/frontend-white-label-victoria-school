import React, { useEffect, useState } from 'react'
import { Nav, NavItem, NavLink, Card, CardBody } from 'reactstrap'

import '@styles/react/apps/app-users.scss'
import { useNavigate } from 'react-router-dom'
import Table from './list/table'
import { useDispatch, useSelector } from 'react-redux'
import { getLessonsGroups } from './store'
import CreateGroupModal from './list/CreateGroupModal'

const LessonsGroupsList = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const store = useSelector((state) => state.schoolAdminLessonsGroups)
  const [showCreateModal, setShowCreateModal] = useState(false)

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
        <Table store={store} openCreateModal={() => setShowCreateModal(true)} />
      </Card>
      <CreateGroupModal show={showCreateModal} closeCreateModal={() => setShowCreateModal(false)} />
    </div>
  )
}

export default LessonsGroupsList
