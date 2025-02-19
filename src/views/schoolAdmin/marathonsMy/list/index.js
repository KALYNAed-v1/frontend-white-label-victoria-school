import React, { Fragment, useEffect, } from 'react'

import '@styles/react/apps/app-users.scss'
import Table from './table'
import { useDispatch, useSelector } from 'react-redux'
import { getMarathonsList } from './store'

const SchoolAdminMarathonsMyList = () => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.schoolAdminMarathonsMyList)

  useEffect(() => {
    dispatch(getMarathonsList())
  }, [])

  return (
    <Fragment>
      <div className='app-user-list'>
        <Table store={store} />
      </div>
    </Fragment>
    
  )
}

export default SchoolAdminMarathonsMyList
