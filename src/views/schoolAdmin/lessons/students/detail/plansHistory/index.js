import { getStudentPlansHistory, changeParams } from "./store"
import { ChevronDown } from "react-feather"
import DataTable from 'react-data-table-component'
import Spinner from '@src/@core/components/spinner/Loading-spinner'
import { useDispatch, useSelector } from 'react-redux'
import { Badge, Col, Input, Row } from 'reactstrap'
import ReactPaginate from 'react-paginate'
import { useEffect } from "react"
import moment from 'moment'


const columns = [
  {
    name: 'Тариф',
    sortable: false,
    sortField: null,
    selector: row => row.id,
    cell: row => (
      <div className='d-flex justify-content-left align-items-center'>
        <div className='d-flex flex-column'>
          <span className='fw-bolder'>{row.planName}</span>
        </div>
      </div>
    )
  },
  {
    name: 'Дія',
    sortable: false,
    sortField: null,
    selector: row => row.id,
    cell: row => {
      return row.amount < 0 ? (
        <Badge color="danger">Списання</Badge>
      ) : (
        <Badge color="success">Нарахування</Badge>
      )
    }
  },
  {
    name: 'Кількість',
    sortable: false,
    sortField: null,
    selector: row => row.id,
    cell: row => (
      <div className='d-flex justify-content-left align-items-center'>
        <div className='d-flex flex-column'>
          <span className='fw-bolder'>{row.amount}</span>
        </div>
      </div>
    )
  },
  {
    name: 'Спосіб',
    sortable: false,
    sortField: null,
    selector: row => row.id,
    cell: row => {
      let status = <Badge color="info">-</Badge>

      switch (row.type) {
        case 1:
          status = <Badge color="secondary">Вручну</Badge>
        break;

        case 2:
          status = <Badge color="info">Автоматично</Badge>
        break;

        case 3:
          status = <Badge color="info">Проведено урок</Badge>
        break;

        case 4:
          status = <Badge color="info">Повернено на баланс</Badge>
        break;
      }

      return status
    }
  },
  {
    name: 'Дата',
    sortable: false,
    sortField: null,
    selector: row => row.id,
    cell: row => (
      <div className='d-flex justify-content-left align-items-center'>
        <div className='d-flex flex-column'>
          <span className='fw-bolder'>{moment(row.createdAt).format('YYYY-MM-DD HH:mm')}</span>
        </div>
      </div>
    )
  },
]

const StudentPlansHistory = ({ studentId }) => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.schoolAdminStudentsPlansHistory)

  useEffect(() => {
    dispatch(getStudentPlansHistory(studentId))
  }, [studentId])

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
                  dispatch(getStudentPlansHistory(studentId))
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
          dispatch(getStudentPlansHistory(studentId))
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

export default StudentPlansHistory