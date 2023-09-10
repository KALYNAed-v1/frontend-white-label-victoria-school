// ** React Imports
import { Fragment, useState, useEffect } from 'react'

// ** Table Columns

// ** Store & Actions
import { archiveSchoolPlan, editPlan, getData } from './store'
import { useDispatch, useSelector } from 'react-redux'

// ** Third Party Components
import ReactPaginate from 'react-paginate'
import DataTable from 'react-data-table-component'
import { Archive, ChevronDown, Edit } from 'react-feather'
import Swal from 'sweetalert2'

// ** Utils

// ** Reactstrap Imports
import {
  Row,
  Col,
  Card,
  Button,
  Badge
} from 'reactstrap'

// ** Styles
import '@styles/react/libs/react-select/_react-select.scss'
import '@styles/react/libs/tables/react-dataTable-component.scss'
import CreateSchoolsPlansModal from './CreateSchoolsPlansModal'
import withReactContent from 'sweetalert2-react-content'
import EditSchoolsPlansModal from './EditSchoolsPlansModal'

const MySwal = withReactContent(Swal)

// ** Table Header
const CustomHeader = ({ toggleSidebar }) => {
  return (
    <div className='invoice-list-table-header w-100 me-1 ms-50 mt-2 mb-75'>
      <Row>
        <Col xl='6' className='d-flex align-items-center p-0'>
          
        </Col>
        <Col
          xl='6'
          className='d-flex align-items-sm-center justify-content-xl-end justify-content-start flex-xl-nowrap flex-wrap flex-sm-row flex-column pe-xl-1 p-0 mt-xl-0 mt-1'
        >
          <div className='d-flex align-items-center table-header-actions'>
            <Button className='add-new-user' color='primary' onClick={toggleSidebar}>
              Створити
            </Button>
          </div>
        </Col>
      </Row>
    </div>
  )
}

const UsersList = ({ settings }) => {
  // ** Store Vars
  const dispatch = useDispatch()
  const store = useSelector(state => state.schoolAdminSchoolsPlans)

  // ** States
  const [sort, setSort] = useState('desc')
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [sortColumn, setSortColumn] = useState('id')
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [sidebarOpen] = useState(false)
  const [sidebarInviteAdminOpen, setSidebarInviteAdminOpen] = useState(false)
  const [showCreateModal, setShowCreateModal] = useState(false)

  // ** Function to toggle sidebar
  const toggleSidebar = () => setShowCreateModal(!sidebarOpen)

  const toggleSidebarInviteAdmin = () => setSidebarInviteAdminOpen(!sidebarInviteAdminOpen)

  // ** Get data on mount
  useEffect(() => {
    dispatch(
      getData({
        sort,
        sortColumn,
        q: searchTerm,
        page: currentPage,
        perPage: rowsPerPage
      })
    )
  }, [dispatch, store.data.length, sort, sortColumn, currentPage])

  const handleArchiveClick = (planId) => {
    return MySwal.fire({
      title: 'Ви впевнені, що хочете архівувати?',
      text: "Дану операцію не можна буде відмінити!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Так, архівувати тариф!',
      cancelButtonText: 'Відміна',
      customClass: {
        confirmButton: 'btn btn-primary',
        cancelButton: 'btn btn-outline-danger ms-1'
      },
      buttonsStyling: false
    }).then(function (result) {
      if (result.value) {
        dispatch(archiveSchoolPlan(planId))
      }
    })
  }

  const columns = [
    {
      name: 'Назва',
      sortable: false,
      minWidth: '300px',
      sortField: null,
      selector: row => row.id,
      cell: row => (
        <div className='d-flex justify-content-left align-items-center'>
          {row.name}
        </div>
      )
    },
    {
      name: 'Статус',
      sortable: false,
      minWidth: '300px',
      sortField: null,
      selector: row => row.id,
      cell: row => (
        <Badge className='text-capitalize' color={row.isActive ? 'light-success' : 'light-secondary'} pill>
          {row.isActive ? 'Активний' : 'Не активний'}
        </Badge>
      )
    },
    {
      name: 'Дії',
      allowOverflow: true,
      maxWidth: '300px',
      cell: (row) => {
        if (row.isActive) {
          return (
            <div className='d-flex'>
              <Edit size={15} className='me-1' onClick={() => dispatch(editPlan(row))}/>
              <Archive size={15} onClick={() => handleArchiveClick(row.id)} />
            </div>
          )
        } else {
          return null
        }
        
      }
    }
  ]

  // ** Function in get data on page change
  const handlePagination = page => {
    dispatch(
      getData({
        sort,
        sortColumn,
        q: searchTerm,
        perPage: rowsPerPage,
        page: page.selected + 1
      })
    )
    setCurrentPage(page.selected + 1)
  }

  // ** Function in get data on rows per page
  const handlePerPage = e => {
    const value = parseInt(e.currentTarget.value)
    dispatch(
      getData({
        sort,
        sortColumn,
        q: searchTerm,
        perPage: value,
        page: currentPage
      })
    )
    setRowsPerPage(value)
  }

  // ** Function in get data on search query change
  const handleFilter = val => {
    setSearchTerm(val)
    dispatch(
      getData({
        sort,
        q: val,
        sortColumn,
        page: currentPage,
        perPage: rowsPerPage
      })
    )
  }

  const reloadTable = () => {
    dispatch(
      getData({
        sort,
        q: '',
        sortColumn,
        page: currentPage,
        perPage: rowsPerPage
      })
    )
  }

  // ** Custom Pagination
  const CustomPagination = () => {
    const count = Number(Math.ceil(store.total / rowsPerPage))

    return (
      <ReactPaginate
        previousLabel={''}
        nextLabel={''}
        pageCount={count || 1}
        activeClassName='active'
        forcePage={currentPage !== 0 ? currentPage - 1 : 0}
        onPageChange={page => handlePagination(page)}
        pageClassName={'page-item'}
        nextLinkClassName={'page-link'}
        nextClassName={'page-item next'}
        previousClassName={'page-item prev'}
        previousLinkClassName={'page-link'}
        pageLinkClassName={'page-link'}
        containerClassName={'pagination react-paginate justify-content-end my-2 pe-1'}
      />
    )
  }

  // ** Table data to render
  const dataToRender = () => {

    return store.data
  }

  const handleSort = (column, sortDirection) => {
    setSort(sortDirection)
    setSortColumn(column.sortField)
    dispatch(
      getData({
        sort,
        sortColumn,
        q: searchTerm,
        page: currentPage,
        perPage: rowsPerPage
      })
    )
  }

  return (
    <Fragment>
      <Card className='overflow-hidden'>
        <div className='react-dataTable'>
          <DataTable
            noHeader
            subHeader
            sortServer
            pagination
            responsive
            paginationServer
            columns={columns}
            onSort={handleSort}
            sortIcon={<ChevronDown />}
            className='react-dataTable'
            paginationComponent={CustomPagination}
            data={dataToRender()}
            subHeaderComponent={
              <CustomHeader
                store={store}
                searchTerm={searchTerm}
                rowsPerPage={rowsPerPage}
                handleFilter={handleFilter}
                handlePerPage={handlePerPage}
                toggleSidebar={toggleSidebar}
                toogleSidebarInviteAdmin={toggleSidebarInviteAdmin}
              />
            }
          />
        </div>
      </Card>
      <CreateSchoolsPlansModal
        show={showCreateModal}
        closeCreateModal={() => setShowCreateModal(false)}
        reloadTable={reloadTable}
        settings={settings}
      />
      <EditSchoolsPlansModal
        editablePlan={store.editablePlan}
        closeEditModal={() => dispatch(editPlan(null))}
        reloadTable={reloadTable}
        settings={settings}
      />
    </Fragment>
  )
}

export default UsersList
