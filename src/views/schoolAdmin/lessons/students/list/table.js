import DataTable from 'react-data-table-component'
import { ChevronDown } from 'react-feather'

import { columns } from './columns'
import Spinner from '@src/@core/components/spinner/Loading-spinner'
import { useDispatch } from 'react-redux'
import { changeParams, getLessonsStudents } from '../store'
import { Col, Input, Row, Button } from 'reactstrap'
import ReactPaginate from 'react-paginate'
import { Fragment, useState } from 'react'

import Sidebar from './Sidebar'
import SidebarInviteAdmin from './SidebarInviteAdmin'

const Table = ({ store }) => {
  const dispatch = useDispatch()

  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [sidebarInviteAdminOpen, setSidebarInviteAdminOpen] = useState(false)

  // ** Function to toggle sidebar
  const toggleSidebar = () => setSidebarOpen(!sidebarOpen)

  const toggleSidebarInviteAdmin = () => setSidebarInviteAdminOpen(!sidebarInviteAdminOpen)

  const progressComponent = () => {
    return (
      <div className='mb-5'>
        <Spinner />
      </div>
    )
  }

  console.log(store.params.status)

  const header = () => {
    return (
      <div className='invoice-list-table-header w-100 me-1 ms-50 mt-2 mb-75'>
        <Row>
          <Col xl='3' className='d-flex align-items-center p-0'>
            <div className='d-flex align-items-center w-100'>
              <label htmlFor='rows-per-page'>Показати</label>
              <Input
                className='mx-50'
                type='select'
                id='rows-per-page'
                defaultValue={store.params.itemsPerPage}
                onChange={e => {
                  dispatch(changeParams({
                    itemsPerPage: e.target.value
                  }))
                  dispatch(getLessonsStudents())
                }}
                style={{ width: '5rem' }}
              >
                <option value='10'>10</option>
                <option value='25'>25</option>
                <option value='50'>50</option>
              </Input>
              <label htmlFor='rows-per-page'>записів</label>
            </div>
          </Col>
          <Col xl='3' className='d-flex align-items-center p-0'>
            <div className='d-flex align-items-center'>
              <Input
                className='mx-50'
                type='select'
                id='rows-per-page'
                value={store.params.status}
                onChange={e => {
                  dispatch(changeParams({
                    status: e.target.value
                  }))
                  dispatch(getLessonsStudents(e.target.value))
                }}
                style={{ width: '12rem' }}
              >
                <option value='all'>Всі записи</option>
                <option value='active'>Активні</option>
                <option value='inactive'>Неактивні</option>
                <option value='disactive'>Деактивовані</option>
              </Input>
            </div>
          </Col>
          <Col
            xl='6'
            className='d-flex align-items-sm-center justify-content-xl-end justify-content-start flex-xl-nowrap flex-wrap flex-sm-row flex-column pe-xl-1 p-0 mt-xl-0 mt-1'
          >
            <div className='d-flex align-items-center mb-sm-0 mb-1 me-1'>
              <label className='mb-0' htmlFor='search-invoice'>
                Пошук:
              </label>
              <Input
                id='search-invoice'
                className='ms-50 w-100'
                type='text'
                defaultValue={store.params.q}
                onChange={e => {
                  dispatch(changeParams({
                    q: e.target.value
                  }))
                  dispatch(getLessonsStudents())
                }}
              />
            </div>
            <div className='d-flex align-items-center table-header-actions'>
              <Button className='me-1' color='primary' onClick={toggleSidebarInviteAdmin}>
                Запросити
              </Button>

              <Button className='add-new-user' color='primary' onClick={toggleSidebar}>
                Створити
              </Button>
            </div>
          </Col>
        </Row>
      </div>
    )
  }

  const pagination = () => {
    const count = Number(Math.ceil(store.total / store.params.itemsPerPage))

    return (
      <ReactPaginate
        previousLabel={''}
        nextLabel={''}
        pageCount={count || 1}
        activeClassName='active'
        forcePage={store.params.currentPage !== 0 ? store.params.currentPage - 1 : 0}
        onPageChange={page => {
          dispatch(changeParams({
            currentPage: page.selected + 1
          }))
          dispatch(getLessonsStudents())
        }}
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


  return (
    <Fragment>
      <div className='react-dataTable'>
        <DataTable
          noHeader
          subHeader
          sortServer
          pagination
          responsive
          paginationServer
          columns={columns}
          sortIcon={<ChevronDown />}
          className='react-dataTable'
          paginationComponent={pagination}
          data={store.data}
          progressPending={store.isLoading}
          progressComponent={progressComponent()}
          subHeaderComponent={
            header()
          }
        />
      </div>
      <Sidebar open={sidebarOpen} toggleSidebar={toggleSidebar} />
      <SidebarInviteAdmin open={sidebarInviteAdminOpen} toggleSidebar={toggleSidebarInviteAdmin} />
    </Fragment>
  )
}

export default Table
