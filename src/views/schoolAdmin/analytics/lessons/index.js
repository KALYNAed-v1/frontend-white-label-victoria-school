import { useDispatch, useSelector } from "react-redux"

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

// ** Reactstrap Imports
import { Card, CardHeader, CardTitle, CardBody, UncontrolledDropdown, DropdownToggle, DropdownMenu, DropdownItem } from 'reactstrap'

import Spinner from '@src/@core/components/spinner/Loading-spinner'
import { useEffect } from "react"
import { changeParams, getAnalyticsLessons } from "./store"

import '@styles/react/libs/charts/recharts.scss'

const periodOptions = [
  { key: 'this-week', label: 'Поточний тиждень' },
  { key: 'previous-week', label: 'Попередній тиждень' },
  { key: 'this-month', label: 'Поточний місяць' },
  { key: 'previous-month', label: 'Попередній місяць' },
  { key: '6-months', label: '6 місяців' },
  { key: '1-year', label: 'Рік' }
]

const AnalyticsLessons = () => {
  const dispatch = useDispatch()
  const store = useSelector(store => store.schoolAdminAnalyticsLessons)

  useEffect(() => {
    dispatch(getAnalyticsLessons())
  }, [store.params])

  const renderLoader = () => (<Spinner />)

  const CustomTooltip = data => {
    if (data.active && data.payload) {
      return (
        <div className='recharts-custom-tooltip'>
          <p className='fw-bold mb-0'>{data.label}</p>
          <hr />
          <div className='active'>
            {data.payload.map(i => {
              console.log(i)
              return (
                <div className='d-flex align-items-center' key={i.dataKey}>
                  <span
                    className='bullet bullet-sm bullet-bordered me-50'
                    style={{
                      backgroundColor: i.fill
                    }}
                  ></span>
                  <span className='text-capitalize me-75'>
                    {i.name} : {i.payload[i.dataKey]}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      )
    }
  
    return null
  }

  const renderAnalytics = () => {
    const data = store.data.all.map((all) => {
      return {
        date: all.date.date,
        all: store.data.all.find((it) => it.date.date === all.date.date).count,
        success: store.data.success.find((it) => it.date.date === all.date.date).count,
        canceled: store.data.canceled.find((it) => it.date.date === all.date.date).count,
        planned: store.data.planned.find((it) => it.date.date === all.date.date).count
      }
    })

    return (
      <div className='recharts-wrapper'>
          <ResponsiveContainer>
            <AreaChart height={400} data={data}>
              <CartesianGrid />
              <XAxis dataKey='date' />
              <YAxis />
              <Tooltip content={CustomTooltip} />
              <Area name="Загалом" dataKey='all' stackId='all' stroke='0' fill='rgba(115, 103, 240, .5)' />
              <Area name="Проведені" dataKey='success' stackId='success' stroke='0' fill='rgb(115, 103, 240)' />
              <Area name="Відмінені" dataKey='canceled' stackId='canceled' stroke='0' fill='rgba(115, 103, 240, .2)' />
              <Area name="Заплановані" dataKey='planned' stackId='planned' stroke='0' fill='rgba(115, 103, 240, .2)' />
            </AreaChart>
          </ResponsiveContainer>
        </div>
    )
  }


  return (
    <Card>
      <CardHeader className='flex-sm-row flex-column justify-content-sm-between justify-content-center align-items-sm-center align-items-start'>
        <CardTitle tag='h4'>Уроки</CardTitle>
        <div className='d-flex align-items-center'>
          <UncontrolledDropdown className='chart-dropdown'>
            <DropdownToggle color='' className='bg-transparent btn-sm border-0 p-50'>
              { periodOptions.find(po => po.key === store.params.period).label }
            </DropdownToggle>
            <DropdownMenu end>
              {periodOptions.map(item => (
                <DropdownItem className='w-100' key={item.key} onClick={() => {
                  dispatch(changeParams({ period: item.key }))
                }}>
                  {item.label}
                </DropdownItem>
              ))}
            </DropdownMenu>
          </UncontrolledDropdown>
        </div>
      </CardHeader>

      <CardBody>
        {store.isLoading && !store.data && renderLoader()}
        {!store.isLoading && store.data && renderAnalytics()}
      </CardBody>
    </Card>
  )
}

export default AnalyticsLessons
