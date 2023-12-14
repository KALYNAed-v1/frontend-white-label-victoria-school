import { useDispatch, useSelector } from "react-redux"
import Table from "./table"
import { getVocabulary } from "./store"
import { Fragment, useEffect } from "react"
import VocabularyCreateModal from "./CreateModal"

const TeacherVocabulary = () => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.teacherVocabulary)

  useEffect(() => {
    dispatch(getVocabulary())
  }, [])

  return (
    <Fragment>
      <Table data={store.data} total={store.total} params={store.params} isLoading={store.isLoading}/>
      <VocabularyCreateModal store={store} />
    </Fragment>
    
  )
}

export default TeacherVocabulary
