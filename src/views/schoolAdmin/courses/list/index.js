// ** React Imports
import { Fragment, useState, useEffect } from 'react'
import { TabContent, TabPane, Nav, NavItem, NavLink } from 'reactstrap'


import Swal from 'sweetalert2'

import withReactContent from 'sweetalert2-react-content'

// ** Store & Actions
import { useDispatch, useSelector } from 'react-redux'
import { getData, deleteCourse, changePosition } from './store'

import CreateCourseModal from './CreateCourseModal'

// ** Styles
import '@styles/react/apps/app-users.scss'
import OwnCourses from './OwnCourses'
import CoursesHeader from './CoursesHeader'
import KalynaAcademy from './KalynaAcademy'

const MySwal = withReactContent(Swal)

const CoursesList = () => {
  const dispatch = useDispatch()
  const store = useSelector(state => state.schoolAdminCourses)

  const [activeTab, setActiveTab] = useState('ownCourses')
  const [showCreateModal, setShowCreateModal] = useState(false)

  const toggleTab = tab => {
    if (activeTab !== tab) {
      setActiveTab(tab)
    }
  }
  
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
      <CoursesHeader
        store={store}
        dispatch={dispatch}
        openCreateModal={() => setShowCreateModal(true)} />

      <Nav className='justify-content-center' tabs>
        <NavItem>
          <NavLink
            active={activeTab === 'ownCourses'}
            onClick={() => {
              toggleTab('ownCourses')
            } }
          >
            Мої курси
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink
            active={activeTab === 'kalynaAcademy'}
            onClick={() => {
              toggleTab('kalynaAcademy')
            } }
          >
            Kalyna Academy
          </NavLink>
      </NavItem>
    </Nav>

    <TabContent className='py-50' activeTab={activeTab}>
      <TabPane tabId='ownCourses'>
        <OwnCourses
          store={store}
          dispatch={dispatch}
          getData={getData}
          deleteCourse={handleDeleteClick}
          changePosition={changePositionHandle}
          openCreateModal={() => setShowCreateModal(true)}
          closeCreateModal={() => setShowCreateModal(false)}
        />
      </TabPane>
      <TabPane tabId='kalynaAcademy'>
        <KalynaAcademy
          store={store}
          dispatch={dispatch}
          getData={getData}
          deleteCourse={handleDeleteClick}
          changePosition={changePositionHandle}
          openCreateModal={() => setShowCreateModal(true)}
          closeCreateModal={() => setShowCreateModal(false)}
        />
      </TabPane>
    </TabContent>
    
    
    
    <CreateCourseModal
      show={showCreateModal}
      closeCreateModal={() => setShowCreateModal(false)}
    />
    </div>
  )
}
export default CoursesList
