// ** React Imports

import { Edit, Trash } from "react-feather"

// ** Renders Client Columns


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
    name: 'Назва',
    sortable: false,
    minWidth: '300px',
    sortField: null,
    selector: row => row.id,
    cell: row => (
      <div className='d-flex justify-content-left align-items-center'>
        {row.name}
      </div>
    )
  },
  {
    name: 'Дії',
    allowOverflow: true,
    maxWidth: '300px',
    cell: () => {
      return (
        <div className='d-flex'>
          
          <Edit size={15} className='me-1' />

          <Trash size={15} />
        </div>
      )
    }
  }
]
