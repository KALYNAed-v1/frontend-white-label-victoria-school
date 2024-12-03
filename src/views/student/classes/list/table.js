import DataTable from 'react-data-table-component'
import { ChevronDown } from 'react-feather'

import Spinner from '@src/@core/components/spinner/Loading-spinner'
import { useDispatch, useSelector } from 'react-redux'
import { changeParams, getClasses } from './store'
import { Badge, Button, Col, Input, Row } from 'reactstrap'
import ReactPaginate from 'react-paginate'
import Avatar from '@components/avatar'
import moment from 'moment'
import { useNavigate } from 'react-router-dom'

const Table = ({ store }) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { school } = useSelector(state => state.auth)

  const progressComponent = () => {
    return (
      <div className='mb-5'>
        <Spinner />
      </div>
    )
  }

  const renderLogo = row => {
    if (row.type === 'personal') {
      if (row.teacher) {
        if (row.teacher.avatar) {
          return (
            <Avatar
              className='me-1'
              color={'light-primary'}
              img={row.teacher.avatar.originalUrl}
            />
          )
        } else {
          return (
            <Avatar
              initials
              className='me-1'
              color={row.avatarColor || 'light-primary'}
              content={`${row.teacher.firstName || ''} ${row.teacher.lastName || ''}`}
            />
          )
        }
      } else {
        return (
          <Avatar
            initials
            className='me-1'
            color={row.avatarColor || 'light-primary'}
            content={`Unknown`}
          />
        )
      }
    } else {
      if (row.group) {
        if (row.group.logo) {
          return (
            <Avatar
              className='me-1'
              color={'light-primary'}
              img={row.group.logo.originalUrl}
            />
          )
        } else {
          return (
            <Avatar
              initials
              className='me-1'
              color={row.avatarColor || 'light-primary'}
              content={row.group.name}
            />
          )
        }
      } else {
        return (
          <Avatar
            initials
            className='me-1'
            color={row.avatarColor || 'light-primary'}
            content={'Без назви'}
          />
        )
      }
    }
  }

  const columns = [
    {
      name: 'Клас',
      sortable: false,
      minWidth: '300px',
      sortField: null,
      selector: row => row.id,
      cell: row => (
        <div className='d-flex justify-content-left align-items-center' onClick={() => { navigate(`/classes/${row.id}`) }}>
          {renderLogo(row)}
          <div className='d-flex flex-column'>
            <span className='fw-bolder'>{row.name}</span>
            <Badge>
              { row.type === 'personal' ? 'Індивідуальне заняття' : 'Групове заняття'}
            </Badge>
            
          </div>
        </div>
      )
    },
    {
      name: 'Вчитель',
      sortable: false,
      minWidth: '300px',
      sortField: null,
      selector: row => row.id,
      cell: row => (
        <div className='d-flex justify-content-left align-items-center' onClick={() => { navigate(`/classes/${row.id}`) }}>
          <div className='d-flex flex-column'>
            <span className='fw-bolder'>{row.teacher ? row.teacher.firstName : ''} {row.teacher ? row.teacher.lastName : ''}</span>
            <small className='text-truncate text-muted mb-0'>{row.teacher ? row.teacher.email : ''}</small>
          </div>
        </div>
      )
    },
    {
      name: 'Наступний урок',
      sortable: false,
      minWidth: '300px',
      sortField: null,
      selector: row => row.id,
      cell: row => (
        <div className='d-flex justify-content-left align-items-center' onClick={() => { navigate(`/classes/${row.id}`) }}>
          <div className='d-flex flex-column'>
            {
              row.nextLesson ? 
              (<span className='fw-bolder'>{moment(row.nextLesson.startAt).format('DD.MM.YYYY HH:mm')}</span>) :
              (' - ')
            }

            {
              school.plansType !== 0 ? (
                <small className='text-truncate text-muted mb-0'>
                  {row.schoolPlanDuration ? row.schoolPlanDuration.duration : row.duration} хв. / {row.myPlans.reduce((total, myPlan) => total + myPlan.count, 0)} уроків
                </small>
              ) : (
                <small className='text-truncate text-muted mb-0'>
                  {row.duration} хв.
                </small>
              )
            }
            
            
          </div>
        </div>
      )
    },
    {
      name: '',
      sortable: false,
      minWidth: '300px',
      sortField: null,
      selector: row => row.id,
      cell: row => (
        <div className='d-flex justify-content-left align-items-center'>
          <div className='d-flex flex-column'>
          <Button onClick={() => { navigate(`/classes/${row.id}`) }} className='me-1' color='primary'>
            Увійти в клас
          </Button>
          </div>
        </div>
      )
    },
  ]

  const header = () => {
    return (
      <div className='invoice-list-table-header w-100 me-1 ms-50 mt-2 mb-75'>
        <Row>
          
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
          dispatch(getLessonsGroupsDetailStudents(groupId))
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
        paginationComponent={() => null}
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
