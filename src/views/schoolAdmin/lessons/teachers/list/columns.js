import { Link } from 'react-router-dom'
import Avatar from '@components/avatar'
import { Badge } from 'reactstrap'

const renderClient = row => {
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
            <span className='fw-bolder'>{row.firstName} {row.lastName}</span>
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
      if (row.teacherLessons && row.teacherLessons.length === 0) {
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