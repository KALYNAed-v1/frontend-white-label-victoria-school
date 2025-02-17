import { Link } from 'react-router-dom'
import Avatar from '@components/avatar'

const renderClient = row => {
  return !row.avatar ? (
    <Avatar
      initials
      className='me-1'
      color={row.avatarColor || 'light-primary'}
      content={`${row.firstName} ${row.lastName}`}
    />
  ) : (
    <Avatar
      img={row.avatar.originalUrl}
      className='me-1'
      color={row.avatarColor || 'light-primary'}
      content={`${row.firstName} ${row.lastName}`}
    />
  )
}

export const columns = [
  {
    name: 'Користувач',
    sortable: false,
    minWidth: '300px',
    sortField: null,
    selector: row => row.id,
    cell: row => (
      <div className='d-flex justify-content-left align-items-center'>
        {renderClient(row)}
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
]