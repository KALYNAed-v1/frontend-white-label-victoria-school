import { useDispatch, useSelector } from "react-redux"
import Table from "./table"
import { getClasses } from "./store"
import { Fragment, useEffect } from "react"

const SchoolAdminAllClasses = () => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.schoolAdminAllClassesList)

  useEffect(() => {
    dispatch(getClasses())
  }, [])

  return (
    <Fragment>
      <Table store={store} />
    </Fragment>
    
  )
}

export default SchoolAdminAllClasses
