import { useDispatch, useSelector } from "react-redux"
import Table from "./table"
import { getVocabulary } from "./store"
import { Fragment, useEffect } from "react"
import VocabularyCreateModal from "./CreateModal"

const SchoolAdminVocabulary = () => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.schoolAdminVocabulary)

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

export default SchoolAdminVocabulary
