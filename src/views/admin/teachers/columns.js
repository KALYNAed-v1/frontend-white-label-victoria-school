// ** React Imports
import { Link } from 'react-router-dom'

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
      content={`${row.firstName} ${row.lastName}`}
    />
  )

  // if (row.avatar.length) {
  //   return <Avatar className='me-1' img={row.avatar} width='32' height='32' />
  // } else {
  //   return (
  //     <Avatar
  //       initials
  //       className='me-1'
  //       color={row.avatarColor || 'light-primary'}
  //       content={row.fullName || 'John Doe'}
  //     />
  //   )
  // }
}

// ** Renders Role Columns
// // const renderRole = row => {
// //   const roleObj = {
// //     subscriber: {
// //       class: 'text-primary',
// //       icon: User
// //     },
// //     maintainer: {
// //       class: 'text-success',
// //       icon: Database
// //     },
// //     editor: {
// //       class: 'text-info',
// //       icon: Edit2
// //     },
// //     author: {
// //       class: 'text-warning',
// //       icon: Settings
// //     },
// //     admin: {
// //       class: 'text-danger',
// //       icon: Slack
// //     }
// //   }

//   const Icon = roleObj[row.role] ? roleObj[row.role].icon : Edit2

//   return (
//     <span className='text-truncate text-capitalize align-middle'>
//       <Icon size={18} className={`${roleObj[row.role] ? roleObj[row.role].class : ''} me-50`} />
//       {row.role}
//     </span>
//   )
// }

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
            to={`/users/teachers/${row.id}`}
            className='user_name text-truncate text-body'
            // onClick={
            //   () => { 
            //     //store.dispatch(getUser(row.id))
            //   }
            // }
          >
            <span className='fw-bolder'>{row.firstName} {row.lastName}</span>
          </Link>
          <small className='text-truncate text-muted mb-0'>{row.email}</small>
        </div>
      </div>
    )
  },
  
  {
    name: 'Статус',
    minWidth: '138px',
    sortable: false,
    sortField: null,
    selector: row => row.status,
    cell: row => {
      if (row.status === 'active') {
        return (
          <Badge color={'light-success'} pill>
            {'Активний'}
          </Badge>
        )
      } else {
        return (
          <Badge color={'light-secondary'} pill>
            {'Не активний'}
          </Badge>
        )
      }
    }
  }
]
