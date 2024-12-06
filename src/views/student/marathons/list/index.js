import React, { Fragment, useEffect, } from 'react'

import '@styles/react/apps/app-users.scss'
import Table from './table'
import { useDispatch, useSelector } from 'react-redux'
import { getMarathonsList } from './store'

const StudentMarathonsList = () => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.studentMarathonsList)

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

export default StudentMarathonsList
