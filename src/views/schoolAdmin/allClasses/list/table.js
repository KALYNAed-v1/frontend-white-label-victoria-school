import DataTable from 'react-data-table-component'
import { ChevronDown } from 'react-feather'

import Spinner from '@src/@core/components/spinner/Loading-spinner'
import { useDispatch } from 'react-redux'
import { Badge, Button, Row } from 'reactstrap'
import Avatar from '@components/avatar'
import moment from 'moment'
import { useNavigate } from 'react-router-dom'
import LessonsRemainingModal from './LessonsRemainingModal'
import { useState } from 'react'

const Table = ({ store }) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [isRemainingModalOpened, setRemainingLessonsOpened] = useState(false)
  const [remainingLessons, setRemainingLessons] = useState(null)

  const progressComponent = () => {
    return (
      <div className='mb-5'>
        <Spinner />
      </div>
    )
  }

  const renderLogo = row => {
    if (row.type === 'personal') {
      if (row.student && row.student.avatar) {
        return (
          <Avatar
            className='me-1'
            color={'light-primary'}
            img={row.student.avatar.originalUrl}
          />
        )
      } else {
        const name = row.student && (row.student.firstName || row.student.lastName) ? `${row.student.firstName} ${row.student.lastName}` : 'Unknown'
        return (
          <Avatar
            initials
            className='me-1'
            color={row.avatarColor || 'light-primary'}
            content={name}
          />
        )
      }
    } else {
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
            content={`${row.group.name}`}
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
        <div className='d-flex justify-content-left align-items-center' onClick={() => { navigate(`/all-classes/${row.id}`) }}>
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
      name: 'Учасники',
      sortable: false,
      minWidth: '300px',
      sortField: null,
      selector: row => row.id,
      cell: row => (
        <div className='d-flex justify-content-left align-items-center' onClick={() => { navigate(`/classes/${row.id}`) }}>
          <div className='d-flex flex-column'>
            {row.type === 'personal' ? 
              (<span className='fw-bolder'>{row.student ? `${row.student.firstName} ${row.student.lastName}` : 'Unknown' }</span>):
              (<span className='fw-bolder'>{row.group.name}</span>)
            }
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
        <div className='d-flex justify-content-left align-items-center'>
          <div className='d-flex flex-column'>
            {
              row.nextLesson ? 
              (<span className='fw-bolder'>{moment(row.nextLesson.startAt).format('DD.MM.YYYY HH:mm')}</span>) :
              (' - ')
            }
            {
              row.student && row.student.plans && row.student.plans.find(p => p.schoolPlanDurationId === row.schoolPlanDurationId) && (
                <small className='text-truncate text-muted mb-0'>
                  {`${row.student.plans.find(p => p.schoolPlanDurationId === row.schoolPlanDurationId).count} уроків`}
                </small>
              )
            }
            {
              row.group && row.group.groupUsers && (
                <small className='text-truncate text-muted mb-0'>
                  <a onClick={() => {
                    setRemainingLessons(row.group.groupUsers)
                    setRemainingLessonsOpened(true)
                  }}>
                    <u>Залишок уроків</u>
                  </a>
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
          <Button onClick={() => {
            navigate(`/all-classes/${row.id}`)
          }} className='me-1' color='primary'>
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
      <LessonsRemainingModal
        isOpened={isRemainingModalOpened}
        closeModal={() => setRemainingLessonsOpened(false)}
        lessons={remainingLessons}
      />
    </div>
  )
}

export default Table
