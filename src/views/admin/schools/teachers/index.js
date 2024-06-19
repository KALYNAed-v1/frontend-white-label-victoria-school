import { useDispatch, useSelector } from "react-redux"
import Table from "./table"
import { getAdminSchoolsTeachers } from "./store"
import { Fragment, useEffect } from "react"

const AdminSchoolsTeachers = ({ schoolId }) => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.adminSchoolsTeachers)

  useEffect(() => {
    dispatch(getAdminSchoolsTeachers(schoolId))
  }, [schoolId])

  return (
    <Fragment>
      <Table schoolId={schoolId} store={store} />
    </Fragment>
    
  )
}

export default AdminSchoolsTeachers
