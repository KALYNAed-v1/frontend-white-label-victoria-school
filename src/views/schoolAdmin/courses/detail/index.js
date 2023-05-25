// ** React Imports
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

// ** Store & Actions
import { getCourse } from './store'
import { useSelector, useDispatch } from 'react-redux'

// ** Reactstrap Imports
import { Row, Col, Alert, TabContent, TabPane } from 'reactstrap'

// ** Styles
import '@styles/react/apps/app-users.scss'

import Tabs from './Tabs'
import MainInfo from './MainInfo'
import LessonsTabs from './Lessons'

const CourseView = () => {
  const [activeTab, setActiveTab] = useState('1')

  const toggleTab = tab => {
    setActiveTab(tab)
  }
  // ** Store Vars
  //const store = useSelector(state => state.schoolAdminCoursesDetail)
  const selectedCourse = useSelector(state => state.schoolAdminCoursesDetail.selectedCourse)
  const selectedCourseId = useSelector(state => state.schoolAdminCoursesDetail.selectedCourseId)
  const dispatch = useDispatch()

  // ** Hooks
  const { id } = useParams()

  // ** Get suer on mount
  useEffect(() => {
    dispatch(getCourse(parseInt(id)))
  }, [dispatch])

  // const [active, setActive] = useState('1')

  // const toggleTab = tab => {
  //   if (active !== tab) {
  //     setActive(tab)
  //   }
  // }

  return selectedCourse !== null && selectedCourse !== undefined ? (
    <div className='app-user-view' key={selectedCourseId}>
      <Row>
        <Col xs={12}>
          <Tabs className='mb-2' activeTab={activeTab} toggleTab={toggleTab} />

          <TabContent activeTab={activeTab}>
            <TabPane tabId='1'>
              <MainInfo data={selectedCourse} />
            </TabPane>
            <TabPane tabId='2'>
              <LessonsTabs data={selectedCourse} />
            </TabPane>
          </TabContent>
        </Col>
      </Row>
    </div>
  ) : (
    <Alert color='danger'>
      <h4 className='alert-heading'>Курсу не існує</h4>
      <div className='alert-body'>
        Курсу з ідентифікатором: {id} не існує. Перейти на список всіх курсів: <Link to='/courses'>Список курсів</Link>
      </div>
    </Alert>
  )
}
export default CourseView
