import { useDispatch, useSelector } from "react-redux"
import Table from "./table"
import { getClasses } from "./store"
import { Fragment, useEffect } from "react"

const TeacherClasses = () => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.teacherClasses)

  useEffect(() => {
    dispatch(getClasses())
  }, [])

  return (
    <Fragment>
      <Table store={store} />
    </Fragment>
    
  )
}

export default TeacherClasses
