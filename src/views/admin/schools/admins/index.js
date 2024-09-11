import { useDispatch, useSelector } from "react-redux"
import Table from "./table"
import { getAdminSchoolsAdmins } from "./store"
import { Fragment, useEffect } from "react"

const AdminSchoolsAdmins = ({ schoolId }) => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.adminSchoolsAdmins)

  useEffect(() => {
    dispatch(getAdminSchoolsAdmins(schoolId))
  }, [schoolId])

  return (
    <Fragment>
      <Table schoolId={schoolId} store={store} />
    </Fragment>
    
  )
}

export default AdminSchoolsAdmins
