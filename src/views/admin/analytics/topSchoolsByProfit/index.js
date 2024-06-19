import React, { useEffect } from 'react'

import '@styles/react/apps/app-users.scss'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { getTopSchoolsByProfit } from './store'
import { ChevronDown } from 'react-feather'
import { Link } from 'react-router-dom'

import Spinner from '@src/@core/components/spinner/Loading-spinner'
import DataTable from 'react-data-table-component'
import { Card, CardHeader, CardTitle } from 'reactstrap'

const AdminAnalyticsTopSchoolsByProfit = (props) => {
  const dispatch = useDispatch()
  const store = useSelector((state) => state.adminAnalyticsTopSchoolsByProfit)

  useEffect(() => {
    dispatch(getTopSchoolsByProfit({
      startDate: props.startDate,
      endDate: props.endDate,
      schoolId: props.schoolId
    }))
  }, [props.startDate, props.endDate, props.schoolId])

  const progressComponent = () => {
    return (
      <div className='mb-5'>
        <Spinner />
      </div>
    )
  }

  const header = () => {
    return (
      <div className='invoice-list-table-header w-100 me-1 ms-50 mt-2 mb-75'>
        
      </div>
    )
  }

  const columns = [
    {
      name: 'Школа',
      sortable: false,
      minWidth: '300px',
      sortField: null,
      selector: row => row.id,
      cell: row => (
        <div className='d-flex justify-content-left align-items-center'>
          <div className='d-flex flex-column'>
            <Link
              to={`/schools/${row.id}`}
              className='text-truncate text-body'
            >
              <span className='fw-bolder'>{row.name}</span>
            </Link>
          </div>
        </div>
      )
    },
    {
      name: 'Оборот',
      sortable: false,
      selector: row => row.profit,
      cell: row => `${row.profit} UAH`
    },
  ]

  return (
    <div className='app-user-list'>
      <Card className='overflow-hidden'>
      <CardHeader>
        <CardTitle tag='h4'>Таблиця шкіл по обороту</CardTitle>
      </CardHeader>
        <div className='react-dataTable'>
          <DataTable
            noHeader
            sortServer
            responsive
            paginationServer
            columns={columns}
            sortIcon={<ChevronDown />}
            className='react-dataTable'
            paginationComponent={null}
            pagination={false}
            data={store.data}
            progressPending={store.isLoading}
            progressComponent={progressComponent()}
  
          />
        </div>
      </Card>
    </div>
  )
}

export default AdminAnalyticsTopSchoolsByProfit
