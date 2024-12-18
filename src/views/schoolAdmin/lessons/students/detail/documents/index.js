import { useDispatch, useSelector } from "react-redux"
import Table from "./table"
import { getLessonsStudentsDocuments } from "./store"
import { Fragment, useEffect, useState } from "react"
import UploadDocument from "./UploadDocument"

const StudentDocuments = ({ userId }) => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.schoolAdminLessonsStudentsDocuments)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    dispatch(getLessonsStudentsDocuments(userId))
  }, [userId])

  return (
    <Fragment>
      <Table userId={userId} store={store} openModal={() => setShowModal(true)} />
      <UploadDocument
        userId={userId}
        show={showModal}
        closeModal={() => setShowModal(false)} 
        reloadTable={() => {
          dispatch(getLessonsStudentsDocuments(userId))
        }}
      />
    </Fragment>
    
  )
}

export default StudentDocuments
