import React, { useEffect, useState } from 'react'
import { Nav, NavItem, NavLink, Card, CardBody } from 'reactstrap'

import '@styles/react/apps/app-users.scss'
import { useNavigate } from 'react-router-dom'
import Table from './list/table'
import { useDispatch, useSelector } from 'react-redux'
import { getPlatformPlans } from './store'
import CreateGroupModal from './list/CreateGroupModal'

const LessonsGroupsList = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const store = useSelector((state) => state.adminPlansPlatform)
  const [showCreateModal, setShowCreateModal] = useState(false)

  useEffect(() => {
    dispatch(getPlatformPlans())
  }, [])

  return (
    <div className='app-user-list'>
      <Table store={store} openCreateModal={() => setShowCreateModal(true)} />
      <CreateGroupModal show={showCreateModal} closeCreateModal={() => setShowCreateModal(false)} />
    </div>
  )
}

export default LessonsGroupsList
