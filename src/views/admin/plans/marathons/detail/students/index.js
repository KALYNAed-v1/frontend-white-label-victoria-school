import { useDispatch, useSelector } from "react-redux"
import Table from "./table"
import { getLessonsGroupsDetailStudents } from "./store"
import { Fragment, useEffect, useState } from "react"
import AttachUserToGroupModal from "./AttachUserToGroupModal"

const GroupsStudents = ({ groupId }) => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.schoolAdminLessonsGroupsDetailStudents)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    dispatch(getLessonsGroupsDetailStudents(groupId))
  }, [groupId])

  return (
    <Fragment>
      <Table groupId={groupId} store={store} openModal={() => setShowModal(true)} />
      <AttachUserToGroupModal
        groupId={groupId}
        show={showModal}
        closeModal={() => setShowModal(false)} 
        reloadTable={() => {
          dispatch(getLessonsGroupsDetailStudents(groupId))
        }}
      />
    </Fragment>
    
  )
}

export default GroupsStudents
