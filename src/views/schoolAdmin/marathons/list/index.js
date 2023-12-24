import React, { Fragment, useEffect, useState } from 'react'

import '@styles/react/apps/app-users.scss'
import { useNavigate } from 'react-router-dom'
import Table from './table'
import { useDispatch, useSelector } from 'react-redux'
import { getMarathonsList } from './store'
import CreateMarathonModal from './CreateMarathonModal'

const SchoolAdminMarathonsList = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const store = useSelector((state) => state.schoolAdminMarathonsList)

  const [showCreateModal, setShowCreateModal] = useState(false)

  useEffect(() => {
    dispatch(getMarathonsList())
  }, [])

  return (
    <Fragment>
      <div className='app-user-list'>
        <Table store={store} openCreateModal={() => setShowCreateModal(true)} />
      </div>
      <CreateMarathonModal
        show={showCreateModal}
        closeCreateModal={() => setShowCreateModal(false)} 
      />
    </Fragment>
    
  )
}

export default SchoolAdminMarathonsList
