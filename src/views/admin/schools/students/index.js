import { useDispatch, useSelector } from "react-redux"
import Table from "./table"
import { getAdminSchoolsStudents } from "./store"
import { Fragment, useEffect } from "react"

const AdminSchoolsStudents = ({ schoolId }) => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.adminSchoolsStudents)

  useEffect(() => {
    dispatch(getAdminSchoolsStudents(schoolId))
  }, [schoolId])

  return (
    <Fragment>
      <Table schoolId={schoolId} store={store} />
    </Fragment>
    
  )
}

export default AdminSchoolsStudents
