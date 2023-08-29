import { useDispatch, useSelector } from "react-redux"
import Table from "./table"
import { getClasses } from "./store"
import { Fragment, useEffect, useState } from "react"

const StudentClasses = () => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.studentClasses)

  useEffect(() => {
    dispatch(getClasses())
  }, [])

  return (
    <Fragment>
      <Table store={store} />
    </Fragment>
    
  )
}

export default StudentClasses
