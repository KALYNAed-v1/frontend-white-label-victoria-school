import { useDispatch, useSelector } from "react-redux"
import Table from "./table"
import { getVocabulary } from "./store"
import { Fragment, useEffect } from "react"

const TeacherVocabulary = () => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.teacherVocabulary)

  useEffect(() => {
    dispatch(getVocabulary())
  }, [])

  return (
    <Table data={store.data} total={store.total} params={store.params} isLoading={store.isLoading}/>
  )
}

export default TeacherVocabulary
