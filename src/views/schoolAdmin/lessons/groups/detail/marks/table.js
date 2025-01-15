import moment from 'moment'
import DataTable from 'react-data-table-component'
import { Link } from 'react-router-dom'
import { ChevronDown, Trash } from 'react-feather'

import Avatar from '@components/avatar'
import Spinner from '@src/@core/components/spinner/Loading-spinner'
import { useDispatch } from 'react-redux'
import { changeParams, getLessonsGroupsDetailMarks } from './store'
import { Button, Col, Input, Row } from 'reactstrap'
import ReactPaginate from 'react-paginate'

const Table = ({ groupId, store, openModal }) => {
  const dispatch = useDispatch()


  const renderGroup = row => {
    if (row.avatar) {
      return (
        <Avatar
          className='me-1'
          color={'light-primary'}
          img={row.avatar.originalUrl}
        />
      )
    }

    return (
      <Avatar
        initials
        className='me-1'
        color={row.avatarColor || 'light-primary'}
        content={`${row.firstName} ${row.lastName}`}
      />
    )
  }

  const columns = [
    {
      name: 'Студент',
      sortable: false,
      minWidth: '300px',
      sortField: null,
      selector: row => row.id,
      cell: row => (
        <div className='d-flex justify-content-left align-items-center'>
          {renderGroup(row)}
          <div className='d-flex flex-column'>
            <Link
              to={`/lessons/students/${row.id}`}
              className='user_name text-truncate text-body'
            >
              <span className='fw-bolder'>{row.firstName} {row.lastName}</span>
            </Link>
            <small className='text-truncate text-muted mb-0'>{row.email}</small>
          </div>
        </div>
      )
    },
    {
      name: 'Оцінка',
      sortable: false,
      sortField: null,
      selector: row => row.id,
      cell: row => (
        <div className='d-flex justify-content-left align-items-center'>
          <div className='d-flex flex-column'>
            <span className='fw-bolder'>{row.mark}/5</span>
          </div>
        </div>
      )
    },
    {
      name: 'Дата уроку',
      sortable: false,
      sortField: null,
      selector: row => row.id,
      cell: row => (
        <div className='d-flex justify-content-left align-items-center'>
          <div className='d-flex flex-column'>
            <span className='fw-bolder'>{moment(row.createdAt).format('DD.MM.YYYY HH:mm')}</span>
          </div>
        </div>
      )
    },
  ]

  const progressComponent = () => {
    return (
      <div className='mb-5'>
        <Spinner />
      </div>
    )
  }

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
                  dispatch(getLessonsGroupsDetailMarks(groupId))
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
          <Col
            xl='5'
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
                  dispatch(getLessonsGroupsDetailMarks(groupId))
                }}
              />
            </div>
          </Col>
          <Col
            xl='4'
            className='d-flex align-items-sm-center justify-content-xl-end justify-content-end flex-xl-nowrap flex-wrap flex-sm-row flex-column pe-xl-1 p-0 mt-xl-0 mt-1'
          >
            <div className='d-flex align-items-center table-header-actions'>
                { <h6>Середній бал: {store.mediumMark || 0 }/5</h6> }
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
          dispatch(getLessonsGroupsDetailMarks(groupId))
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
  )
}

export default Table
