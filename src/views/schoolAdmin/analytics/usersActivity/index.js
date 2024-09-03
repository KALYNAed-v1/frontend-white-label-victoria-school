import { useDispatch, useSelector } from "react-redux"
import classnames from 'classnames'
import Chart from 'react-apexcharts'
// ** Reactstrap Imports
import { Card, CardHeader, CardTitle, CardBody, Row, Col, CardText } from 'reactstrap'

import Spinner from '@src/@core/components/spinner/Loading-spinner'
import { Fragment, useEffect } from "react"

import { getAnalyticsUsersActivity } from "./store"
import { Link } from "react-router-dom"



const AnalyticsUsersActivity = () => {
  const dispatch = useDispatch()

  const store = useSelector(store => store.schoolAdminAnalyticsUsersActivity)

  useEffect(() => {
    dispatch(getAnalyticsUsersActivity())
  }, [store.params])

  const renderLoader = () => (<Spinner />)

  if (store.isLoading) {
    return (
      <Card>
        <CardBody>
          <div className='d-flex justify-content-between align-items-center'>
            {renderLoader()}
          </div>
        </CardBody>
      </Card>
    )
  }

  const studentsOptions = {
    chart: {
      toolbar: {
        show: false
      }
    },
    dataLabels: {
      enabled: false
    },
    legend: { show: false },
    comparedResult: [2, -3, 8],
    labels: ['Деактивовані', 'Неактивні', 'Активні'],
    stroke: { width: 0 },
    colors: ['rgb(234, 84, 85)', 'rgb(255, 159, 67)', 'rgb(40, 199, 111)'],
    grid: {
      padding: {
        right: -20,
        bottom: -8,
        left: -20
      }
    },
    plotOptions: {
      pie: {
        startAngle: -10,
        donut: {
          labels: {
            show: true,
            name: {
              offsetY: 15
            },
            value: {
              offsetY: -15,
              formatter(val) {
                return `${parseInt(val)}`
              }
            },
            total: {
              show: true,
              offsetY: 15,
              label: 'Студенти',
              formatter() {
                return `${studentsActive + studentsNotActive + studentsDisactive}`
              }
            }
          }
        }
      }
    },
    responsive: [
      {
        breakpoint: 1325,
        options: {
          chart: {
            height: 100
          }
        }
      },
      {
        breakpoint: 1200,
        options: {
          chart: {
            height: 120
          }
        }
      },
      {
        breakpoint: 1065,
        options: {
          chart: {
            height: 100
          }
        }
      },
      {
        breakpoint: 992,
        options: {
          chart: {
            height: 120
          }
        }
      }
    ]
  }
  
  const teachersOptions = {
    chart: {
      toolbar: {
        show: false
      }
    },
    dataLabels: {
      enabled: false
    },
    legend: { show: false },
    comparedResult: [2, -3, 8],
    labels: ['Деактивовані', 'Неактивні', 'Активні'],
    stroke: { width: 0 },
    colors: ['rgb(234, 84, 85)', 'rgb(255, 159, 67)', 'rgb(40, 199, 111)'],
    grid: {
      padding: {
        right: -20,
        bottom: -8,
        left: -20
      }
    },
    plotOptions: {
      pie: {
        startAngle: -10,
        donut: {
          labels: {
            show: true,
            name: {
              offsetY: 15
            },
            value: {
              offsetY: -15,
              formatter(val) {
                return `${parseInt(val)}`
              }
            },
            total: {
              show: true,
              offsetY: 15,
              label: 'Вчителі',
              formatter() {
                return `${teachersActive + teachersNotActive + teachersDisactive}`
              }
            }
          }
        }
      }
    },
    responsive: [
      {
        breakpoint: 1325,
        options: {
          chart: {
            height: 100
          }
        }
      },
      {
        breakpoint: 1200,
        options: {
          chart: {
            height: 120
          }
        }
      },
      {
        breakpoint: 1065,
        options: {
          chart: {
            height: 100
          }
        }
      },
      {
        breakpoint: 992,
        options: {
          chart: {
            height: 120
          }
        }
      }
    ]
  }

  let studentsNotActive = 0
  let studentsActive = 0
  let studentsDisactive = 0
  let teachersNotActive = 0
  let teachersActive = 0
  let teachersDisactive = 0

  if (!store.isLoading && store.data) {
    studentsDisactive = store.data.studentsDisactive
    studentsNotActive = store.data.studentsNotActive
    studentsActive = store.data.studentsActive
    teachersActive = store.data.teachersActive
    teachersNotActive = store.data.teachersNotActive
    teachersDisactive = store.data.teachersDisactive
  }

  const renderStudentsChartInfo = () => {
    const listData = [
      {
        color: 'rgb(40, 199, 111)',
        text: 'Активні',
        result: studentsActive,
        status: 'active'
      },
      {
        color: 'rgb(255, 159, 67)',
        text: 'Неактивні',
        result: studentsNotActive,
        status: 'inactive'
      },
      {
        color: 'rgb(234, 84, 85)',
        text: 'Деактивовані',
        result: studentsDisactive,
        status: 'disactive'
      }
    ]
    return listData.map((item, index) => {
      return (
        <div
          key={index}
          className={classnames('d-flex justify-content-between', {
            'mb-0': index !== listData.length - 1
          })}
        >
          <div className='d-flex align-items-center me-2'>
            <span style={{ backgroundColor: item.color}} className='bullet me-50 cursor-pointer'></span>
            
            <Link to={`/lessons/students?status=${item.status}`}>
              <span className='ms-75 text-truncate text-body'><u>{item.text}</u></span>
            </Link>
          </div>
          <span>{item.result}</span>
        </div>
      )
    })
  }

  const renderTeachersChartInfo = () => {
    const listData = [
      {
        color: 'rgb(40, 199, 111)',
        text: 'Активні',
        result: teachersActive,
        status: 'active'
      },
      {
        color: 'rgb(255, 159, 67)',
        text: 'Неактивні',
        result: teachersNotActive,
        status: 'inactive'
      },
      {
        color: 'rgb(234, 84, 85)',
        text: 'Деактивовані',
        result: teachersDisactive,
        status: 'disactive'
      }
    ]
    return listData.map((item, index) => {
      return (
        <div
          key={index}
          className={classnames('d-flex justify-content-between', {
            'mb-0': index !== listData.length - 1
          })}
        >
          <div className='d-flex align-items-center me-2'>
            <span style={{ backgroundColor: item.color}} className='bullet me-50 cursor-pointer'></span>
            <Link to={`/lessons/teachers?status=${item.status}`}>
              <span className='ms-75 text-truncate text-body'><u>{item.text}</u></span>
            </Link>
          </div>
          <span>{item.result}</span>
        </div>
      )
    })
  }


  return (
    <Fragment>
      <Row>
        <Col lg='6' sm='6'>
          <Card className='earnings-card'>
            <CardBody>
              <Row>
                <Col xs='6'>
                  <CardTitle className='mb-1'>Студенти</CardTitle>
                  <div className='font-small-2'>Загалом</div>
                  <h5 className='mb-1'>{`${studentsActive + studentsNotActive + studentsDisactive}`}</h5>
                  <CardText className='font-small-4'>
                    <div className='pt-25'>{renderStudentsChartInfo()}</div>
                  </CardText>
                </Col>
                <Col xs='6'>
                  <Chart options={studentsOptions} series={[studentsDisactive, studentsNotActive, studentsActive]} type='donut' height={160} />
                </Col>
              </Row>
            </CardBody>
          </Card>
        </Col>
        <Col lg='6' sm='6'>
          <Card className='earnings-card'>
            <CardBody>
              <Row>
                <Col xs='6'>
                  <CardTitle className='mb-1'>Вчителі</CardTitle>
                  <div className='font-small-2'>Загалом</div>
                  <h5 className='mb-1'>{`${teachersActive + teachersNotActive + teachersDisactive}`}</h5>
                  <CardText className='font-small-4'>
                    <div className='pt-25'>{renderTeachersChartInfo()}</div>
                  </CardText>
                </Col>
                <Col xs='6'>
                  <Chart options={teachersOptions} series={[teachersDisactive, teachersNotActive, teachersActive]} type='donut' height={160} />
                </Col>
              </Row>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Fragment>
  )
}

export default AnalyticsUsersActivity
