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
    sortField: 'createdAt',
    selector: row => row.createdAt,
    cell: row => `${moment(row.createdAt).format('YYYY-MM-DD')}`
  },
  {
    name: 'Студенти',
    sortable: true,
    sortField: 'studentsCount',
    selector: row => row.studentsCount,
    cell: row => `${row.studentsCount}`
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
    sortField: 'lastPaymentAmount',
    selector: row => row.lastPaymentAmount,
    cell: row => `${row.lastPaymentAmount} UAH`
  },
  {
    name: 'Ост. поповнення балансу',
    sortable: true,
    sortField: 'lastPaymentAt',
    selector: row => row.lastPaymentAt,
    cell: row => `${moment(row.lastPaymentAt).isValid() ? moment(row.lastPaymentAt).format('YYYY-MM-DD HH:mm') : '-'}`
  },
  {
    name: 'Активний до',
    sortable: true,
    sortField: 'subscriptionEndAt',
    selector: row => row.subscriptionEndAt,
    cell: row => `${moment(row.subscriptionEndAt).isValid() ? moment(row.subscriptionEndAt).format('YYYY-MM-DD HH:mm') : '-'}`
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
