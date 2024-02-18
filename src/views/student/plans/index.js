import moment from 'moment'
import classnames from 'classnames'
import React, { Fragment, useEffect, useState } from 'react'
import {
  Nav, 
  NavItem, 
  NavLink, 
  Card, 
  CardBody, 
  CardHeader, 
  CardTitle, 
  Row, 
  Col, 
  Badge, 
  Alert, 
  Progress, 
  Button, 
  CardText, 
  ListGroup, 
  ListGroupItem,
  TabContent,
  TabPane,
  Label
} from 'reactstrap'

import '@styles/react/apps/app-users.scss'
import '@styles/base/pages/page-pricing.scss'
import '@styles/react/libs/react-select/_react-select.scss'

import { useNavigate } from 'react-router-dom'

import { useDispatch, useSelector } from 'react-redux'
import Select, { components } from 'react-select' // eslint-disable-line

import { selectThemeColors } from '@utils'

import { getStudentPlans, payStudentPlan, togglePaymentModal } from './store'
import Spinner from '@src/@core/components/spinner/Loading-spinner'
import PaymentModal from './paymentModal'



const defaultCols = {
  sm: { offset: 2, size: 10 },
  lg: { offset: 2, size: 10 }
}

const StudentPlans = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const store = useSelector((state) => state.studentPlans)
  const [activeTab, setActiveTab] = useState('1')
  const [plansSelectState, setPlansSelectState] = useState(null)

  useEffect(() => {
    dispatch(getStudentPlans())
  }, [])

  useEffect(() => {
    if (store.otherPlans.length > 0) {
      const newPlansSelectState = {}

      store.otherPlans.forEach((plan) => {
        const minDuration = plan.durations.reduce((prev, curr) => prev.duration < curr.duration ? prev : curr)
        const minPack = minDuration.packs.reduce((prev, curr) => prev.count < curr.count ? prev : curr)
        newPlansSelectState[plan.id] = {
          duration: minDuration,
          pack: minPack
        }
      })

      setPlansSelectState(newPlansSelectState)
    }
  }, [store.otherPlans])
  
  console.log(plansSelectState)

  const renderOtherPlans = () => {
    if (!store.otherPlans || store.otherPlans.length < 1) {
      return null
    }

    return (
      <div id='pricing-table'>
        <div className='text-center'>
          <h1 className='mt-5 mb-5'>Доступні тарифи</h1>
        </div>

        <Row className='pricing-card'>
          <Row>{renderPricingCards()}</Row>
        </Row>
      </div>
    )
  }

  const DurationComponent = ({ data, ...props }) => {
    return (
      <components.Option {...props}>
        <span className={`bullet bullet-${data.color} bullet-sm me-50`}></span>
        {data.label}
      </components.Option>
    )
  }

  const PackComponent = ({ data, ...props }) => {
    return (
      <components.Option {...props}>
        <span className={`bullet bullet-${data.color} bullet-sm me-50`}></span>
        {data.label}
      </components.Option>
    )
  }

  const renderPricingCards = () => {
    if (!plansSelectState) {
      return null
    }

    return store.otherPlans.map((item, index) => {
      return (
        <Col key={index} {...{ md: 4, xs: 12 }}>
          <Card
            className={classnames('text-center', {
              border: false,
              'shadow-none': false,
              popular: false,
              'border-primary': false,
              [`${item.name.toLowerCase()}-pricing`]: item.name
            })}
          >
            <CardBody>
              <h3>{item.name}</h3>
              <CardText>{item.description}</CardText>
              <div className='annual-plan'>
                <div className='plan-price mt-2'>
                  
                  <span className={`pricing-${item.name.toLowerCase()}-value fw-bolder text-primary`} style={{
                    fontSize: '2.5rem',
                    lineHeight: 'initial'
                  }}>
                    {plansSelectState[item.id]?.pack?.amount || 0} UAH
                  </span>
                 
                </div>
              </div>
              <Col xs={12}>
                <Label className='form-label' for='label'>
                  Тривалість уроку
                </Label>
                <Select
                  id='label'
                  value={item.durations.map(d => ({ label: `${d.duration} хв`, value: d.id})).find(x => parseInt(x.value) === parseInt(plansSelectState[item.id]?.duration?.id))}
                  options={item.durations.map(d => ({ label: `${d.duration} хв`, value: d.id}))}
                  theme={selectThemeColors}
                  className='react-select'
                  classNamePrefix='select'
                  isClearable={false}
                  isSearchable={false}
                  onChange={data => {
                    const newPlansSelectState = {...plansSelectState}
                    newPlansSelectState[item.id].duration = item.durations.find(d => parseInt(d.id) === parseInt(data.value))
                    newPlansSelectState[item.id].pack = newPlansSelectState[item.id].duration.packs.reduce((prev, curr) => prev.count < curr.count ? prev : curr)

                    setPlansSelectState(newPlansSelectState)
                  }}
                  components={{
                    Option: DurationComponent
                  }}
                />
             </Col>
             <Col xs={12} className='mt-1'>
                <Label className='form-label' for='label'>
                  Кількість уроків
                </Label>
                <Select
                  id='label'
                  value={
                    item.durations
                      .find(x => parseInt(x.id) === parseInt(plansSelectState[item.id]?.duration?.id)).packs
                      .map(p => ({ label: `${p.count} уроків`, value: p.id }))
                      .find(x => parseInt(x.value) === parseInt(plansSelectState[item.id]?.pack?.id))
                  }
                  options={item.durations
                    .find(x => parseInt(x.id) === parseInt(plansSelectState[item.id]?.duration?.id)).packs
                    .map(p => ({ label: `${p.count} уроків`, value: p.id }))}
                  theme={selectThemeColors}
                  className='react-select'
                  classNamePrefix='select'
                  isClearable={false}
                  isSearchable={false}
                  onChange={data => {
                    const newPlansSelectState = {...plansSelectState}
                    newPlansSelectState[item.id].pack = newPlansSelectState[item.id].duration.packs.find(p => parseInt(p.id) === parseInt(data.value))

                    setPlansSelectState(newPlansSelectState)
                  }}
                  components={{
                    Option: PackComponent
                  }}
                />
             </Col>
              <Button className='mt-1' block outline={false} color={'primary'} onClick={() => {
                dispatch(payStudentPlan({
                  planPackId: plansSelectState[item.id].pack.id
                }))
              }}>
                Замовити
              </Button>
            </CardBody>
          </Card>
        </Col>
      )
    })


    return null;

    return store.otherPlans.map((item, index) => {
      return (
        <Col key={index} {...{ md: 4, xs: 12 }}>
          <Card
            className={classnames('text-center', {
              border: false,
              'shadow-none': false,
              popular: false,
              'border-primary': false,
              [`${item.plan.name.toLowerCase()}-pricing`]: item.plan.name
            })}
          >
            <CardBody>
              <h3>{item.plan.name}</h3>
              <CardText>{item.plan.description}</CardText>
              <div className='annual-plan'>
                <div className='plan-price mt-2'>
                  
                  <span className={`pricing-${item.plan.name.toLowerCase()}-value fw-bolder text-primary`} style={{
                    fontSize: '2.5rem',
                    lineHeight: 'initial'
                  }}>
                    {item.amount} UAH
                  </span>
                 
                </div>
              </div>
              <ListGroup tag='ul' className='list-group-circle text-start mb-2'>
                <ListGroupItem key={1} tag='li'>
                  {item.count} уроків
                </ListGroupItem>
              </ListGroup>
              <Button block outline={false} color={'primary'} onClick={() => {
                dispatch(payStudentPlan({
                  planPackId: item.id
                }))
              }}>
                Замовити
              </Button>
            </CardBody>
          </Card>
        </Col>
      )
    })
  }

  const renderPlan = (plan) => {
    return (
      <Fragment>
        <Card>
          <CardBody className='my-2 py-25'>
            <Row>
              <Col md='6'>
                <div className='mb-2 pb-50'>
                  <h5>
                    {plan.plan.name || ''}
                  </h5>
                  <span>{plan.plan.description || ''}</span>
                </div>
                <div className='mb-2 pb-50'>
                  <h5>Активний до {moment(plan.expiredAt).format('DD.MM.YYYY')}</h5>
                  <span>Всі невикористані уроки не переносяться</span>
                </div>
                <div className='mb-2 mb-md-1'>
                  <h5>
                  {plan.pack.amount} {'UAH '}
                    <Badge color='light-primary' className='ms-50'>
                      Популярний
                    </Badge>
                  </h5>
                  <span>В пакет входить {plan.pack.count} уроків</span>
                </div>
              </Col>
              <Col md='6'>
                <div className='plan-statistics pt-1'>
                  <div className='d-flex justify-content-between'>
                    <h5 className='fw-bolder'>Залишилось уроків</h5>
                    <h5 className='fw-bolder'>{plan.count || ''} із {plan.pack.count}</h5>
                  </div>
                  <Progress className='mb-50' value={plan.count / plan.pack.count * 100} />
                </div>
              </Col>
              <Col xs={12}>
                <Button color='primary' className='me-1 mt-1' disabled={!plan.plan.isActive} onClick={() => {
                  dispatch(payStudentPlan({
                    planPackId: plan.pack.id
                  }))
                }}>
                  Замовити ще
                </Button>
              </Col>
            </Row>
          </CardBody>
        </Card>
      </Fragment>
    )
  }

  const progressComponent = () => {
    return (
      <div className='mb-5'>
        <Spinner />
      </div>
    )
  }

  if (store.isLoading) {
    return progressComponent()
  }

  return (
    <div className='app-user-list'>
      <Nav pills className='mb-2'>
        <NavItem>
          <NavLink active={activeTab === '1'} onClick={() => setActiveTab('1')}>
            <span className='fw-bold'>Мої тарифи</span>
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink active={activeTab === '2'} onClick={() => setActiveTab('2')}>
            <span className='fw-bold'>Інші тарифи</span>
          </NavLink>
        </NavItem>
      </Nav>
      <TabContent activeTab={activeTab}>
        <TabPane tabId='1'>
          {store.data.map((plan) => renderPlan(plan))}
        </TabPane>
        <TabPane tabId='2'>
          {renderOtherPlans()}
        </TabPane>
      </TabContent>

      <PaymentModal
        opened={store.isPaymentModalOpened} 
        schoolPackId={store.selectedPlanToPay}
        amountToPay={store.amountToPay}
        toggleModal={(state) => dispatch(togglePaymentModal(state))}
      />
    </div>
  )
}

export default StudentPlans
