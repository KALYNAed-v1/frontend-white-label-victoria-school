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
  TabPane
} from 'reactstrap'

import '@styles/react/apps/app-users.scss'
import '@styles/base/pages/page-pricing.scss'
import { useNavigate } from 'react-router-dom'

import { useDispatch, useSelector } from 'react-redux'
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

  useEffect(() => {
    dispatch(getStudentPlans())
  }, [])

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

  const renderPricingCards = () => {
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
