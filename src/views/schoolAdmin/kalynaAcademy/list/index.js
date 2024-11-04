// ** React Imports
import { useState, useEffect } from 'react'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

// ** Store & Actions
import { useDispatch, useSelector } from 'react-redux'
import { getData } from './store'

import CreateCourseModal from './CreateCourseModal'

// ** Styles
import '@styles/react/apps/app-users.scss'
import CoursesHeader from './CoursesHeader'
import KalynaAcademy from './KalynaAcademy'

const MySwal = withReactContent(Swal)

const CoursesList = () => {
  const dispatch = useDispatch()
  const store = useSelector(state => state.schoolAdminCoursesKalynaAcademy)
  const { school } = useSelector(state => state.auth)

  const [showCreateModal, setShowCreateModal] = useState(false)
  
  // ** Get products
  useEffect(() => {
    dispatch(
      getData({
        q: '',
        page: 1,
        perPage: 1000000
      })
    )
  }, [dispatch])

  return (
    <div className='app-user-list'>
      {
        school.key === 'tec' && (
          <CoursesHeader
            store={store}
            dispatch={dispatch}
            openCreateModal={() => setShowCreateModal(true)} 
          />
        )
      }
      
      <KalynaAcademy
        store={store}
        dispatch={dispatch}
        getData={getData}
        items={store.data}
        openCreateModal={() => setShowCreateModal(true)}
        closeCreateModal={() => setShowCreateModal(false)}
      />

      {
        school.key === 'tec' && (
          <CreateCourseModal
            show={showCreateModal}
            closeCreateModal={() => setShowCreateModal(false)}
          />
        )
      }
    </div>
  )
}
export default CoursesList
