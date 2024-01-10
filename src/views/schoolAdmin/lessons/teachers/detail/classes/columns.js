export const columns = [
  {
    name: 'Клас',
    sortable: false,
    minWidth: '300px',
    sortField: null,
    selector: row => row.id,
    cell: row => (
      <div className='d-flex justify-content-left align-items-center'>
        <div className='d-flex flex-column'>
          <span className='fw-bolder'>{row.type === 'personal' ? `${row.student?.firstName} ${row.student?.lastName}` : row.group?.name }</span>
          <small className='text-truncate text-muted mb-0'>ID: {row.id}</small>
        </div>
      </div>
    )
  },
]