import React, { useEffect } from 'react'

import '@styles/react/apps/app-users.scss'
import { useNavigate } from 'react-router-dom'
import Table from './table'
import { useDispatch, useSelector } from 'react-redux'
import { getHandbookList } from './store'

const SchoolAdminHandbookList = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const store = useSelector((state) => state.schoolAdminHandbookList)

  useEffect(() => {
    dispatch(getHandbookList())
  }, [])

  return (
    <div className='app-user-list'>
      <Table store={store} />
    </div>
  )
}

export default SchoolAdminHandbookList
