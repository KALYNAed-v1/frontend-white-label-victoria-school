import DataTable from 'react-data-table-component'
import { ChevronDown } from 'react-feather'

import { columns } from './columns'
import Spinner from '@src/@core/components/spinner/Loading-spinner'
import { useDispatch } from 'react-redux'
import { changeParams, getLessonsTeacherDetailFeedbacks } from './store'
import { Button, Col, Input, Modal, ModalBody, ModalHeader, Row } from 'reactstrap'
import ReactPaginate from 'react-paginate'
import { Link } from 'react-router-dom'
import { Fragment, useState } from 'react'

const Table = ({ teacherId, store, openModal }) => {
  const dispatch = useDispatch()
  const [commentText, setCommentText] = useState(null)

  const renderModal = () => {
    return (
      <Modal scrollable isOpen={commentText !== null} toggle={() => setCommentText(null)} className='modal-dialog-centered modal-lg' backdrop={'static'}>
        <ModalHeader className='bg-transparent' toggle={() => setCommentText(null)}>Коментар</ModalHeader>
        <ModalBody className='mx-50 pb-5'>
          <Row className='gy-1 pt-75'>
            {commentText}
          </Row>
        </ModalBody>
      </Modal>
    )
  }

  const progressComponent = () => {
    return (
      <div className='mb-5'>
        <Spinner />
      </div>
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
          <div className='d-flex flex-column'>
            <Link
              to={`/lessons/students/${row.student?.id}`}
              className='user_name text-truncate text-body'
            >
              <span className='fw-bolder'>{`${row.user?.firstName} ${row.user?.lastName}`}</span>
            </Link>
            <small className='text-truncate text-muted mb-0'>ID: {row.id}</small>
  
          </div>
        </div>
      )
    },
    {
      name: 'Оцінка',
      sortable: false,
      minWidth: '50px',
      sortField: null,
      selector: row => row.id,
      cell: row => (
        <div className='d-flex justify-content-left align-items-center'>
          <div className='d-flex flex-column'>
            <span className='fw-bolder'>{row.mark}</span>
          </div>
        </div>
      )
    },
    {
      name: 'Коментар',
      sortable: false,
      minWidth: '300px',
      sortField: null,
      selector: row => row.id,
      cell: row => (
        row.comment ? <div className='d-flex justify-content-left align-items-center'>
          <div className='d-flex flex-column'>
            <Button
              outline
              onClick={() => { setCommentText(row.comment) }}
            >
              Переглянути коментар
            </Button>
          </div>
        </div> : null
      )
    },
  ]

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
                  dispatch(getLessonsTeacherDetailFeedbacks(teacherId))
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
          dispatch(getLessonsTeacherDetailFeedbacks(teacherId))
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
      {renderModal()}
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
    </Fragment>
  )
}

export default Table
