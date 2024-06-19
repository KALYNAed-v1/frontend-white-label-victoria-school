import { useDispatch, useSelector } from "react-redux"
import Table from "./table"
import { getAdminSchoolsPlans } from "./store"
import { Fragment, useEffect } from "react"

const AdminSchoolsPlans = ({ schoolId }) => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.adminSchoolsPlans)

  useEffect(() => {
    dispatch(getAdminSchoolsPlans(schoolId))
  }, [schoolId])

  return (
    <Fragment>
      <Table schoolId={schoolId} store={store} />
    </Fragment>
    
  )
}

export default AdminSchoolsPlans
