import { useDispatch, useSelector } from "react-redux"
import Table from "./table"
import { getLessonsGroupsDetailMarks } from "./store"
import { Fragment, useEffect } from "react"

const GroupsMarks = ({ groupId }) => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.schoolAdminLessonsGroupsDetailMarks)

  useEffect(() => {
    dispatch(getLessonsGroupsDetailMarks(groupId))
  }, [groupId])

  return (
    <Fragment>
      <Table groupId={groupId} store={store} openModal={() => {}} />
    </Fragment>
  )
}

export default GroupsMarks
