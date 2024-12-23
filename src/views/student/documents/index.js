import { useDispatch, useSelector } from "react-redux"
import Table from "./table"
import { getLessonsStudentsDocuments } from "./store"
import { Fragment, useEffect } from "react"

const StudentDocuments = () => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.studentLessonsStudentsDocuments)

  useEffect(() => {
    dispatch(getLessonsStudentsDocuments())
  }, [])

  return (
    <Fragment>
      <Table store={store} />
    </Fragment>
    
  )
}

export default StudentDocuments
