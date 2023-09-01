import { useDispatch, useSelector } from "react-redux"

import Chart from 'react-apexcharts'
// ** Reactstrap Imports
import { Card, CardHeader, CardTitle, CardBody, UncontrolledDropdown, DropdownToggle, DropdownMenu, DropdownItem } from 'reactstrap'

import Spinner from '@src/@core/components/spinner/Loading-spinner'
import { useContext, useEffect } from "react"
import { ThemeColors } from '@src/utility/context/ThemeColors'
import { changeParams, getAnalyticsAverageCheck } from "./store"

import '@styles/react/libs/charts/recharts.scss'
import '@styles/react/libs/charts/apex-charts.scss'

const periodOptions = [
  { key: 'this-week', label: 'Поточний тиждень' },
  { key: 'previous-week', label: 'Попередній тиждень' },
  { key: 'this-month', label: 'Поточний місяць' },
  { key: 'previous-month', label: 'Попередній місяць' },
  { key: '6-months', label: '6 місяців' },
  { key: '1-year', label: 'Рік' }
]

const AnalyticsAverageCheck = () => {
  const dispatch = useDispatch()
  const context = useContext(ThemeColors)
  const store = useSelector(store => store.schoolAdminAnalyticsAverageCheck)

  useEffect(() => {
    dispatch(getAnalyticsAverageCheck())
  }, [store.params])

  const renderLoader = () => (<Spinner />)

  const renderAnalytics = () => {
    const options = {
      chart: {
        toolbar: { show: false },
        zoom: { enabled: false },
        type: 'line',
        dropShadow: {
          enabled: true,
          top: 18,
          left: 2,
          blur: 5,
          opacity: 0.2
        },
        offsetX: -10
      },
      stroke: {
        curve: 'smooth',
        width: 4
      },
      grid: {
        borderColor: '#ebe9f1',
        padding: {
          top: -20,
          bottom: 5,
          left: 20
        }
      },
      legend: {
        show: false
      },
      colors: ['#df87f2'],
      fill: {
        type: 'gradient',
        gradient: {
          shade: 'dark',
          inverseColors: false,
          gradientToColors: [context.colors.primary.main],
          shadeIntensity: 1,
          type: 'horizontal',
          opacityFrom: 1,
          opacityTo: 1,
          stops: [0, 100, 100, 100]
        }
      },
      markers: {
        size: 0,
        hover: {
          size: 5
        }
      },
      xaxis: {
        labels: {
          offsetY: 5,
          style: {
            colors: '#b9b9c3',
            fontSize: '0.857rem',
            fontFamily: 'Montserrat'
          }
        },
        axisTicks: {
          show: false
        },
        categories: store.data.map(item => item.date.date),
        axisBorder: {
          show: false
        },
        tickPlacement: 'on'
      },
      yaxis: {
        tickAmount: 5,
        labels: {
          style: {
            colors: '#b9b9c3',
            fontSize: '0.857rem',
            fontFamily: 'Montserrat'
          },
          formatter(val) {
            return val > 999 ? `${(val / 1000).toFixed(1)}k` : val
          }
        }
      },
      tooltip: {
        x: { show: false }
      }
    }

    const series = [{
      name: 'Середній чек',
      data: store.data.map(item => item.averageCheck)
    }]

    return (
      <Chart options={options} series={series} type='line' height={240} />
    )
  }


  return (
    <Card>
      <CardHeader className='align-items-start'>
        <CardTitle className='mb-25' tag='h4'>Середній чек</CardTitle>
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

      <CardBody className='mt-25 pb-0'>
        {store.isLoading && !store.data && renderLoader()}
        {!store.isLoading && store.data && renderAnalytics()}
      </CardBody>
    </Card>
  )
}

export default AnalyticsAverageCheck
