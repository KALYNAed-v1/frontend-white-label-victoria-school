import { Fragment, useEffect, useState } from "react"
import { Button, Col, Row } from "reactstrap"
import { useDispatch, useSelector } from "react-redux"
import { getMarathonsCourses } from "./store"
import OwnCourses from "./OwnCourses"
import Lessons from "./Lessons"

const CoursesTab = ({ marathonId }) => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.schoolAdminMarathonsMyViewCourses)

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
        <OwnCourses
          store={store}
          dispatch={dispatch}
          getData={getMarathonsCourses}
          items={store.data}
        />
      </div>
    </Fragment>
  )
}

export default CoursesTab
