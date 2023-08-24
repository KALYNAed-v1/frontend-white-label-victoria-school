import { Link } from 'react-router-dom'
import Avatar from '@components/avatar'
import { Trash } from 'react-feather'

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
      content={`${row.firstName} ${row.lastName}`}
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
          <span className='fw-bolder'>{row.firstName} {row.lastName}</span>
          <small className='text-truncate text-muted mb-0'>ID: {row.id} {row.email}</small>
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
        <div className='d-flex' onClick={() => {
          
        }}>
          <Trash size={15} />
        </div>
      )
    }
  }
]