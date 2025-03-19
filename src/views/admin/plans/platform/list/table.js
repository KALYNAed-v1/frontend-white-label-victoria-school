import moment from 'moment'
import DataTable from 'react-data-table-component'
import { Archive, ChevronDown, Edit } from 'react-feather'

import Spinner from '@src/@core/components/spinner/Loading-spinner'
import { useDispatch } from 'react-redux'
import { archivePlatformPlan, changeParams, getPlatformPlans } from '../store'
import { Button, Col, Input, Row, Badge, UncontrolledTooltip } from 'reactstrap'
import ReactPaginate from 'react-paginate'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

const MySwal = withReactContent(Swal)

const Table = ({ store, openCreateModal, setSelectedPlan }) => {
  const dispatch = useDispatch()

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
        dispatch(archivePlatformPlan(planId))
      }
    })
  }

  const columns = [
    {
      name: 'Назва тарифу',
      sortable: false,
      minWidth: '300px',
      sortField: null,
      selector: row => row.name,
      cell: row => (
        <div className='d-flex justify-content-left align-items-center'>
          <span className='fw-bolder'>{row.name}</span>
        </div>
      )
    },
    {
      name: 'Ціна за студента',
      sortable: false,
      sortField: null,
      selector: row => row.price,
      cell: row => (
        <div className='d-flex justify-content-left align-items-center'>
          <span>{row.price} UAH</span>
        </div>
      )
    },
    {
      name: 'Для всіх шкіл',
      sortable: false,
      sortField: null,
      selector: row => row.isPublic,
      cell: row => (
        <Badge color={`light-${row.isPublic ? 'success' : 'secondary'}`} pill>
          {`${row.isPublic ? 'Так' : 'Ні'}`}
        </Badge>
      )
    },
    {
      name: 'Тип',
      sortable: false,
      sortField: null,
      selector: row => row.isSale,
      cell: row => (
        <Badge color={`light-${row.isSale ? 'primary' : 'secondary'}`} pill>
          {`${row.isSale ? 'Акційний' : 'Стандартний'}`}
        </Badge>
      )
    },
    {
      name: 'Дата початку дії',
      sortable: false,
      sortField: null,
      selector: row => row.startAt,
      cell: row => (
        <div className='d-flex justify-content-center align-items-center'>
          <span>{row.startAt ? moment(row.startAt).format('DD.MM.YYYY') : '-'}</span>
        </div>
      )
    },
    {
      name: 'Дата закінчення дії',
      sortable: false,
      sortField: null,
      selector: row => row.endAt,
      cell: row => (
        <div className='d-flex justify-content-center align-items-center'>
          <span>{row.endAt ? moment(row.endAt).format('DD.MM.YYYY') : '-'}</span>
        </div>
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
              <Edit className='me-1' id={`edit-plan-${row.id}`} size={15} onClick={() => setSelectedPlan(row)} />
              <UncontrolledTooltip placement='top' target={`edit-plan-${row.id}`}>
                Редагувати
              </UncontrolledTooltip>
              <Archive id={`archive-plan-${row.id}`} size={15} onClick={() => handleArchiveClick(row.id)} />
              <UncontrolledTooltip placement='top' target={`archive-plan-${row.id}`}>
                Архівувати
              </UncontrolledTooltip>
            </div>
          )
        } else {
          return null
        }
        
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
                  dispatch(getPlatformPlans())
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
                  dispatch(getPlatformPlans())
                }}
              />
            </div>
            <div className='d-flex align-items-center table-header-actions'>

            <Button className='add-new-user' color='primary' onClick={openCreateModal}>
              Створити тариф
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
        // forcePage={store.params.currentPage !== 0 ? store.params.currentPage - 1 : 0}
        onPageChange={page => {
          dispatch(changeParams({
            currentPage: page.selected + 1
          }))
          dispatch(getPlatformPlans())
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
