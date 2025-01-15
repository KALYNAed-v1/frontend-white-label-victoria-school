import { useDispatch, useSelector } from "react-redux"
import Table from "./table"
import { getSchoolAdminLessonsStudentsDetailClassesMarks } from "./store"
import { Fragment, useEffect } from "react"

const ClassMarks = ({ classId, userId }) => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.schoolAdminLessonsStudentsDetailClassesMarks)

  useEffect(() => {
    dispatch(getSchoolAdminLessonsStudentsDetailClassesMarks({userId, classId}))
  }, [classId])

  return (
    <Fragment>
      <Table userId={userId} classId={classId} store={store} openModal={() => {}} />
    </Fragment>
  )
}

export default ClassMarks
