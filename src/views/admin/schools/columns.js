// ** React Imports
import { Link } from 'react-router-dom'
import moment from 'moment'

// ** Custom Components
import Avatar from '@components/avatar'

// ** Store & Actions
// import { store } from '@store/store'
// import { getUser, deleteUser } from './store'

// ** Reactstrap Imports
import { Badge } from 'reactstrap'

// ** Renders Client Columns
const renderClient = row => {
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
    name: 'Школа',
    sortable: true,
    minWidth: '300px',
    sortField: 'name',
    selector: row => row.name,
    cell: row => (
      <div className='d-flex justify-content-left align-items-center'>
        {renderClient(row)}
        <div className='d-flex flex-column'>
          <Link
            to={`/schools/${row.id}`}
            className='user_name text-truncate text-body'
            // onClick={
            //   () => { 
            //     //store.dispatch(getUser(row.id))
            //   }
            // }
          >
            <span className='fw-bolder'>{row.name}</span>
          </Link>
          <small className='text-truncate text-muted mb-0'>{row.key}</small>
        </div>
      </div>
    )
  },
  {
    name: 'Дата реєстрації',
    sortable: true,
    sortField: 'created_at',
    selector: row => row.created_at,
    cell: row => `${moment(row.created_at).format('YYYY-MM-DD')}`
  },
  {
    name: 'Студенти',
    sortable: true,
    sortField: 'students_count',
    selector: row => row.students_count,
    cell: row => `${row.students_count}`
  },
  {
    name: 'Телефон',
    sortable: true,
    sortField: 'phone',
    selector: row => row.phone,
    cell: row => `${row.phone}`
  },
  {
    name: 'Ост. поповнення балансу',
    sortable: true,
    sortField: 'last_payment_amount',
    selector: row => row.last_payment_amount,
    cell: row => `${row.last_payment_amount} UAH`
  },
  {
    name: 'Ост. поповнення балансу',
    sortable: true,
    sortField: 'last_payment_at',
    selector: row => row.last_payment_at,
    cell: row => `${moment(row.last_payment_at).isValid() ? moment(row.last_payment_at).format('YYYY-MM-DD HH:mm') : '-'}`
  },
  {
    name: 'Активний до',
    sortable: true,
    sortField: 'subscription_end_at',
    selector: row => row.subscription_end_at,
    cell: row => `${moment(row.subscription_end_at).isValid() ? moment(row.subscription_end_at).format('YYYY-MM-DD HH:mm') : '-'}`
  },
  {
    name: 'Баланс',
    minWidth: '138px',
    sortable: true,
    sortField: 'balance',
    selector: row => row.balance,
    cell: row => `${(row.balance / 100).toFixed(2)} UAH`
  }
]
