import moment from 'moment'

import DataTable from 'react-data-table-component'
import { ChevronDown } from 'react-feather'

import { Link } from 'react-router-dom'
import Spinner from '@src/@core/components/spinner/Loading-spinner'
import { useDispatch } from 'react-redux'
import { changeParams, getMarathonsList } from './store'
import { Col, Input, Row, Button, Badge } from 'reactstrap'
import ReactPaginate from 'react-paginate'

const Table = ({ store, openCreateModal }) => {
  const dispatch = useDispatch()

  const columns = [
    {
      name: 'Назва марафону',
      sortable: false,
      minWidth: '300px',
      sortField: null,
      selector: row => row.id,
      cell: row => (
        <div className='d-flex justify-content-left align-items-center'>
          <div className='d-flex flex-column'>
            <Link
              to={`/marathons/${row.id}`}
              className='text-truncate text-body'
            >
              <span className='fw-bolder'>{row.name}</span>
            </Link>
          </div>
        </div>
      )
    },
    {
      name: 'Дата початку',
      sortable: false,
      sortField: null,
      selector: row => row.id,
      cell: row => (
        <div className='d-flex justify-content-left align-items-center'>
          <div className='d-flex flex-column'>
            <span className='fw-bolder'>{moment(row.startAt).format('DD.MM.YYYY HH:mm')}</span>
          </div>
        </div>
      )
    },
    {
      name: 'Дата закінчення',
      sortable: false,
      sortField: null,
      selector: row => row.id,
      cell: row => (
        <div className='d-flex justify-content-left align-items-center'>
          <div className='d-flex flex-column'>
            <span className='fw-bolder'>{ row.endType === 1 ? moment(row.endAt).format('DD.MM.YYYY HH:mm') : '-'}</span>
          </div>
        </div>
      )
    },
    {
      name: 'Квота',
      sortable: false,
      sortField: null,
      selector: row => row.id,
      cell: row => (
        <div className='d-flex justify-content-left align-items-center'>
          <div className='d-flex flex-column'>
            <span className='fw-bolder'>{row.membersLimit} учасників</span>
          </div>
        </div>
      )
    },
    {
      name: 'Статус',
      sortable: false,
      sortField: null,
      selector: row => row.id,
      cell: row => {
        let status = <Badge color="info">Запланований</Badge>

        switch (row.status) {
          case 'planned':
            status = <Badge color="info">Запланований</Badge>
          break;

          case 'active':
            status = <Badge color="success">Активний</Badge>
          break;

          case 'canceled':
            status = <Badge color="primary">Відмінений</Badge>
          break;

          case 'finished':
            status = <Badge color="primary">Завершений</Badge>
          break;
        }

        return status
      }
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
          <Col xl='6' className='d-flex align-items-center p-0'>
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
                  dispatch(getMarathonsList())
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
                  dispatch(getMarathonsList())
                }}
              />
            </div>
            <div className='d-flex align-items-center table-header-actions'>
              <Button className='add-new-marathon' color='primary' onClick={openCreateModal}>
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
          dispatch(getMarathonsList())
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
