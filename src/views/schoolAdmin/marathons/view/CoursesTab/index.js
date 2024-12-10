import { Fragment, useEffect, useState } from "react"
import { Button, Col, Row } from "reactstrap"
import AddCourseModal from "./AddCourseModal"
import { useDispatch, useSelector } from "react-redux"
import { getMarathonsCourses } from "./store"
import OwnCourses from "./OwnCourses"
import Lessons from "./Lessons"

const CoursesTab = ({ marathonId }) => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.schoolAdminMarathonsViewCourses)

  const [showAddModal, setShowAddModal] = useState(false)

  useEffect(() => {
    if (marathonId) {
      dispatch(getMarathonsCourses(marathonId))
    }
  }, [marathonId])

  if (store.selectedCourse) {
    return (
      <Lessons selectedCourse={store.selectedCourse} marathonId={marathonId} />
    )
  }

  return (
    <Fragment>
      <div className='app-user-view'>
        <div className='ecommerce-header'>
          <Row>
            <Col sm='12'>
              <div className='ecommerce-header-items'>
                <div className='view-options d-flex'>
                  <Button
                      tag='label'
                      color='primary'
                      onClick={() => setShowAddModal(true)}
                    >
                      Додати курс
                    </Button>
                </div>
              </div>
            </Col>
          </Row>
        </div>

        <OwnCourses
          store={store}
          dispatch={dispatch}
          getData={getMarathonsCourses}
          items={store.data}
        />
      </div>

      <AddCourseModal
        show={showAddModal}
        closeModal={() => setShowAddModal(false)}
        marathonId={marathonId}
        getMarathonsCourses={getMarathonsCourses}
      />
    </Fragment>
  )
}

export default CoursesTab
