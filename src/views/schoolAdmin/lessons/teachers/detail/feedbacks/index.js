import { useDispatch, useSelector } from "react-redux"
import Table from "./table"
import { getLessonsTeacherDetailFeedbacks } from "./store"
import { Fragment, useEffect, useState } from "react"

const TeacherFeedbacks = ({ teacherId }) => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.schoolAdminLessonsTeacherDetailFeedbacks)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    dispatch(getLessonsTeacherDetailFeedbacks(teacherId))
  }, [teacherId])

  return (
    <Fragment>
      <Table teacherId={teacherId} store={store} openModal={() => setShowModal(true)} />
    </Fragment>
    
  )
}

export default TeacherFeedbacks
