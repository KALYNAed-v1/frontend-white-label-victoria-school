// ** React Imports
import { Fragment, useState, useEffect } from 'react'

import Swal from 'sweetalert2'

import withReactContent from 'sweetalert2-react-content'

import Courses from './Courses'

// ** Store & Actions
import { useDispatch, useSelector } from 'react-redux'
import { getData, deleteCourse, changePosition } from './store'

import CreateCourseModal from './CreateCourseModal'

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
  const store = useSelector(state => state.schoolAdminCourses)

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

  const handleDeleteClick = (id) => {
    return MySwal.fire({
      title: 'Ви впевнені, що хочете видалити?',
      text: "Дану операцію не можна буде відмінити!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Так, видалити!',
      cancelButtonText: 'Відміна',
      customClass: {
        confirmButton: 'btn btn-primary',
        cancelButton: 'btn btn-outline-danger ms-1'
      },
      buttonsStyling: false
    }).then(function (result) {
      if (result.value) {
        dispatch(deleteCourse(id))
      }
    })
  }

  const changePositionHandle = (positions) => {
    dispatch(changePosition({ positions }))
  }

  return (
    <div className='app-user-list'>
      <Courses
        store={store}
        dispatch={dispatch}
        getData={getData}
        deleteCourse={handleDeleteClick}
        changePosition={changePositionHandle}
        openCreateModal={() => setShowCreateModal(true)}
        closeCreateModal={() => setShowCreateModal(false)}
      />
      <CreateCourseModal
        show={showCreateModal}
        closeCreateModal={() => setShowCreateModal(false)}
      />
    </div>
  )
}
export default CoursesList
