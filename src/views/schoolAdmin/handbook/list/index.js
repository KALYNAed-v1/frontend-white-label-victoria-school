// ** React Imports
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

// ** Store & Actions
import { getHandbookList } from './store'
import { useSelector, useDispatch } from 'react-redux'

// ** Reactstrap Imports
import { Row, Col, Alert, TabContent, TabPane } from 'reactstrap'

// ** Styles
import '@styles/react/apps/app-users.scss'

import LessonsTabs from './Lessons'

const Handbook = () => {
  const dispatch = useDispatch()
  const store = useSelector(state => state.schoolAdminHandbookList)

  // ** Get suer on mount
  useEffect(() => {
    dispatch(getHandbookList())
  }, [])

  return store.data !== null && store.data !== undefined ? (
    <div className='app-user-view'>
      <Row>
        <Col xs={12}>
          <LessonsTabs data={store.data} />
        </Col>
      </Row>
    </div>
  ) : null
}
export default Handbook
