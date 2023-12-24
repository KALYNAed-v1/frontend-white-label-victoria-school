import DataTable from 'react-data-table-component'
import { ChevronDown, CreditCard, Trash } from 'react-feather'

import Avatar from '@components/avatar'
import Spinner from '@src/@core/components/spinner/Loading-spinner'
import { useDispatch, useSelector } from 'react-redux'
import { changeParams, deleteMarathonsMember, getMarathonsMembers, makePaymentMarathonsMember } from './store'
import { Col, Input, Row, Button, Badge } from 'reactstrap'
import ReactPaginate from 'react-paginate'
import { Fragment, useEffect, useState } from 'react'
import InviteModal from './InviteModal'

const renderUser = row => {
  return (
    <Avatar
      initials
      className='me-1'
      color={row.avatarColor || 'light-primary'}
      content={`${row.firstName} ${row.lastName}`}
    />
  )
}

const UsersTab = ({ marathonId }) => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.schoolAdminMarathonsViewMembers)
  const [isInviteModalOpened, setIsInviteModalOpened] = useState(false)

  useEffect(() => {
    if (marathonId) {
      dispatch(getMarathonsMembers(marathonId))
    }
  }, [marathonId])

  const columns = [
    {
      name: 'Користувач',
      sortable: false,
      minWidth: '300px',
      sortField: null,
      selector: row => row.id,
      cell: row => (
        <div className='d-flex justify-content-left align-items-center'>
          {renderUser(row)}
          <div className='d-flex flex-column'>
            <span className='fw-bolder'>{row.firstName} {row.lastName}</span>
            <small className='text-truncate text-muted mb-0'>{row.email}</small>
          </div>
        </div>
      )
    },
    {
      name: 'Статус оплати',
      sortable: false,
      sortField: null,
      selector: row => row.id,
      cell: row => {
        let status = <Badge color="warning">Оплата відсутня</Badge>

        switch (row.marathonUser.paymentStatus) {
          case 'pending':
            status = <Badge color="warning">Оплата відсутня</Badge>
          break;

          case 'paid':
            status = <Badge color="success">Активний</Badge>
          break;
        }

        return status
      }
    },
    {
      name: '',
      sortable: false,
      sortField: null,
      selector: row => row.id,
      cell: row => (
        <div className='d-flex justify-content-left align-items-center'>
          {
            row.marathonUser.paymentStatus !== 'paid' && (
              <Button onClick={() => {
                dispatch(makePaymentMarathonsMember({
                  marathonId,
                  memberId: row.id
                }))
              }} className='me-1' color='primary'>
                <CreditCard size={14} />
              </Button>
            )
          }

          <Button onClick={() => {
            dispatch(deleteMarathonsMember({
              marathonId,
              memberId: row.id
            }))
          }} className='me-1' color='primary'>
            <Trash size={14} />
          </Button>
          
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
                  dispatch(getMarathonsMembers(marathonId))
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
                  dispatch(getMarathonsMembers(marathonId))
                }}
              />
            </div>
            <div className='d-flex align-items-center table-header-actions'>
              <Button className='add-new-marathon' color='primary' onClick={ () => setIsInviteModalOpened(true)}>
                Запросити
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
            currentPage: page
          }))
          dispatch(getMarathonsMembers(marathonId))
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
      <InviteModal marathonId={marathonId} show={isInviteModalOpened} closeModal={() => setIsInviteModalOpened(false)} />
    </Fragment>
    
  )
}

export default UsersTab
