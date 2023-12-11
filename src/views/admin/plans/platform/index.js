import React, { useEffect, useState } from 'react'
import { Nav, NavItem, NavLink, Card, CardBody } from 'reactstrap'

import '@styles/react/apps/app-users.scss'
import { useNavigate } from 'react-router-dom'
import Table from './list/table'
import { useDispatch, useSelector } from 'react-redux'
import { getPlatformPlans } from './store'
import CreatePlanModal from './list/CreatePlanModal'
import EditPlanModal from './list/EditPlanModal'

const PlatformPlansList = () => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.adminPlansPlatform)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState(null)

  useEffect(() => {
    dispatch(getPlatformPlans())
  }, [])

  return (
    <div className='app-user-list'>
      <Table store={store} openCreateModal={() => setShowCreateModal(true)} setSelectedPlan={setSelectedPlan} />
      <CreatePlanModal show={showCreateModal} closeCreateModal={() => setShowCreateModal(false)} />
      <EditPlanModal selectedPlan={selectedPlan} closeCreateModal={() => setSelectedPlan(null)} />
    </div>
  )
}

export default PlatformPlansList
