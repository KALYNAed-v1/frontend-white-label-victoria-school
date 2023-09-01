import { Link } from 'react-router-dom'
import Avatar from '@components/avatar'
import moment from 'moment'

const renderUser = row => {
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

export const columns = [
  {
    name: 'Студент',
    sortable: false,
    minWidth: '300px',
    sortField: null,
    selector: row => row.id,
    cell: row => (
      <div className='d-flex justify-content-left align-items-center'>
        {renderUser(row)}
        <div className='d-flex flex-column'>
          <Link
            to={`/users/students/${row.id}`}
            className='user_name text-truncate text-body'
          >
            <span className='fw-bolder'>{row.firstName } {row.lastName}</span>
          </Link>
          <small className='text-truncate text-muted mb-0'></small>
        </div>
      </div>
    )
  },
  {
    name: 'Кількість уроків',
    sortable: false,
    minWidth: '300px',
    sortField: null,
    selector: row => row.id,
    cell: row => (
      <div className='d-flex justify-content-left align-items-center'>
        <div className='d-flex flex-column'>
            <span className='fw-bolder'>{row.plans[0].count }</span>
            <small className='text-truncate text-muted mb-0'></small>
        </div>
      </div>
    )
  },
  {
    name: 'Активні до',
    sortable: false,
    minWidth: '300px',
    sortField: null,
    selector: row => row.id,
    cell: row => (
      <div className='d-flex justify-content-left align-items-center'>
        <div className='d-flex flex-column'>
            <span className='fw-bolder'>{moment(row.plans[0].expiredAt).format('DD.MM.YYYY') }</span>
            <small className='text-truncate text-muted mb-0'></small>
        </div>
      </div>
    )
  },
]