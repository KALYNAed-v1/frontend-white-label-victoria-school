import { useDispatch, useSelector } from "react-redux"
import Table from "./table"
import { getVocabulary } from "./store"
import { Fragment, useEffect } from "react"
import VocabularyCreateModal from "./CreateModal"

const StudentVocabulary = () => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.studentVocabulary)

  useEffect(() => {
    dispatch(getVocabulary())
  }, [])

  return (
    <Fragment>
      <VocabularyCreateModal store={store} />
      <Table data={store.data} total={store.total} params={store.params} isLoading={store.isLoading}/>
    </Fragment>
    
  )
}

export default StudentVocabulary
