import { Link } from 'react-router-dom'
import Avatar from '@components/avatar'
import { Badge } from 'reactstrap'

const renderClient = row => {
  return (
    <Avatar
      initials
      className='me-1'
      color={row.avatarColor || 'light-primary'}
      content={`${row.first_name} ${row.last_name}`}
    />
  )
}

export const columns = [
  {
    name: 'Вчитель',
    sortable: false,
    minWidth: '300px',
    sortField: null,
    selector: row => row.id,
    cell: row => (
      <div className='d-flex justify-content-left align-items-center'>
        {renderClient(row)}
        <div className='d-flex flex-column'>
          <Link
            to={`/lessons/teachers/${row.id}`}
            className='user_name text-truncate text-body'
          >
            <span className='fw-bolder'>{row.first_name} {row.last_name}</span>
          </Link>
          <small className='text-truncate text-muted mb-0'>{row.email}</small>
        </div>
      </div>
    )
  },
  {
    name: 'Журнал заповнений павильно?',
    sortable: false,
    minWidth: '300px',
    sortField: null,
    selector: row => row.id,
    cell: row => {
      if (!row.teacher_id) {
        return (
          <Badge color={'light-success'} pill>
            {'Так'}
          </Badge>
        )
      } else {
        return (
          <Badge color={'light-danger'} pill>
            {'Ні'}
          </Badge>
        )
      }
    }
  },
]