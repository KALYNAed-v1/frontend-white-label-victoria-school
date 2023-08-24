import { useDispatch, useSelector } from "react-redux"
import Table from "./table"
import { getLessonsTeacherDetailClasses } from "./store"
import { Fragment, useEffect, useState } from "react"

const TeacherClasses = ({ teacherId }) => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.schoolAdminLessonsTeacherDetailClasses)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    dispatch(getLessonsTeacherDetailClasses(teacherId))
  }, [teacherId])

  return (
    <Fragment>
      <Table teacherId={teacherId} store={store} openModal={() => setShowModal(true)} />
    </Fragment>
    
  )
}

export default TeacherClasses
