import { Link } from 'react-router-dom'
import Avatar from '@components/avatar'

const renderGroup = row => {
  if (row.logo) {
    return (
      <Avatar
        className='me-1'
        color={'light-primary'}
        img={row.logo.originalUrl}
      />
    )
  }

  return (
    <Avatar
      initials
      className='me-1'
      color={row.avatarColor || 'light-primary'}
      content={`${row.name}`}
    />
  )
}

export const columns = [
  {
    name: 'Група',
    sortable: false,
    minWidth: '300px',
    sortField: null,
    selector: row => row.id,
    cell: row => (
      <div className='d-flex justify-content-left align-items-center'>
        {renderGroup(row)}
        <div className='d-flex flex-column'>
          <Link
            to={`/lessons/groups/${row.id}`}
            className='user_name text-truncate text-body'
          >
            <span className='fw-bolder'>{row.name}</span>
          </Link>
          <small className='text-truncate text-muted mb-0'></small>
        </div>
      </div>
    )
  },
]