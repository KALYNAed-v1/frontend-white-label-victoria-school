import { Link } from 'react-router-dom'
import { Button } from 'reactstrap'

export const columns = [
  {
    name: 'Студент',
    sortable: false,
    minWidth: '300px',
    sortField: null,
    selector: row => row.id,
    cell: row => (
      
      <div className='d-flex justify-content-left align-items-center'>
        <div className='d-flex flex-column'>
          <Link
            to={`/lessons/students/${row.student?.id}`}
            className='user_name text-truncate text-body'
          >
            <span className='fw-bolder'>{`${row.user?.firstName} ${row.user?.lastName}`}</span>
          </Link>
          <small className='text-truncate text-muted mb-0'>ID: {row.id}</small>

        </div>
      </div>
    )
  },
  {
    name: 'Оцінка',
    sortable: false,
    minWidth: '50px',
    sortField: null,
    selector: row => row.id,
    cell: row => (
      <div className='d-flex justify-content-left align-items-center'>
        <div className='d-flex flex-column'>
          <span className='fw-bolder'>{row.mark}</span>
        </div>
      </div>
    )
  },
  {
    name: 'Коментар',
    sortable: false,
    minWidth: '300px',
    sortField: null,
    selector: row => row.id,
    cell: row => (
      row.teacherComment ? <div className='d-flex justify-content-left align-items-center'>
        <div className='d-flex flex-column'>
          <Button
            outline
            onClick={() => {}}
          >
            Переглянути коментар
          </Button>
        </div>
      </div> : null
    )
  },
]