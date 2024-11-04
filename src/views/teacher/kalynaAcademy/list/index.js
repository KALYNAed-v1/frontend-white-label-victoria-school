// ** React Imports
import { Fragment, useState, useEffect } from 'react'

import Swal from 'sweetalert2'

import withReactContent from 'sweetalert2-react-content'

import Courses from './Courses'

// ** Store & Actions
import { useDispatch, useSelector } from 'react-redux'
import { getData } from './store'

// ** Styles
import '@styles/react/apps/app-users.scss'

const MySwal = withReactContent(Swal)

const CoursesList = () => {
  // ** States
  const [currentPage] = useState(1)
  const [rowsPerPage] = useState(10)
  const [showCreateModal, setShowCreateModal] = useState(false)

  // ** Vars
  const dispatch = useDispatch()
  const store = useSelector(state => state.teacherCoursesKalynaAcademy)

  // ** Get products
  useEffect(() => {
    dispatch(
      getData({
        q: '',
        page: currentPage,
        perPage: rowsPerPage
      })
    )
  }, [dispatch])

  return (
    <div className='app-user-list'>
      <Courses
        store={store}
        dispatch={dispatch}
        getData={getData}
      />
    </div>
  )
}
export default CoursesList
