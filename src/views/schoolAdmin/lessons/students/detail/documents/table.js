import DataTable from 'react-data-table-component'
import { Link } from 'react-router-dom'
import { ChevronDown, Trash, Download } from 'react-feather'

import Spinner from '@src/@core/components/spinner/Loading-spinner'
import { useDispatch } from 'react-redux'
import { changeParams, deleteLessonsStudentsDocuments, getLessonsStudentsDocuments } from './store'
import { Button, Col, Input, Row, UncontrolledTooltip } from 'reactstrap'
import ReactPaginate from 'react-paginate'

const Table = ({ userId, store, openModal }) => {
  const dispatch = useDispatch()

  const columns = [
    {
      name: 'Назва',
      sortable: false,
      minWidth: '300px',
      sortField: null,
      selector: row => row.id,
      cell: row => (
        <div className='d-flex justify-content-left align-items-center'>
          <div className='d-flex flex-column'>
            <span className='fw-bolder'>{row.name}</span>
          </div>
        </div>
      )
    },
    {
      name: 'Дії',
      allowOverflow: true,
      maxWidth: '300px',
      cell: (row) => {
        return (
          <div className='mt-50 mt-sm-0'>
            <Button outline className='btn-icon me-1' id={`sschool-admin-lessons-students-documents-download-${row.id}`} onClick={() => {
              window.open(row.file.originalUrl, '_blank').focus();
            }}>
              <Download className='font-medium-3' />
            </Button>
            <UncontrolledTooltip placement='top' target={`sschool-admin-lessons-students-documents-download-${row.id}`}>
              Завантажити
            </UncontrolledTooltip>
            <Button outline color="danger" className='btn-icon' id={`school-admin-lessons-students-documents-delete-${row.id}`} onClick={() => {
              dispatch(deleteLessonsStudentsDocuments({
                id: row.id,
                userId
              }))
            }}>
              <Trash className='font-medium-3' />
            </Button>
            <UncontrolledTooltip placement='top' target={`school-admin-lessons-students-documents-delete-${row.id}`}>
              Видалити
            </UncontrolledTooltip>
          </div>
        )
      }
    }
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
                  dispatch(getLessonsStudentsDocuments(userId))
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
                  dispatch(getLessonsStudentsDocuments(userId))
                }}
              />
            </div>
            <div className='d-flex align-items-center table-header-actions'>

            <Button className='add-new-user' color='primary' onClick={openModal}>
              Завантажити документ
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
          dispatch(getLessonsStudentsDocuments(userId))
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
