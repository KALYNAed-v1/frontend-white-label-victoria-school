// ** React Imports
import { Fragment, useState, useEffect } from 'react'

// ** Reactstrap Imports
import { Row, Col, TabContent, TabPane, Alert } from 'reactstrap'
import { useLocation } from "react-router-dom"

import Spinner from '@src/@core/components/spinner/Loading-spinner'

// ** Demo Components
import Tabs from './Tabs'
// import Breadcrumbs from '@components/breadcrumbs'
// import BillingTabContent from './BillingTabContent'
import AccountTabContent from './AccountTabContent'
//import SecurityTabContent from './SecurityTabContent'
import ScheduleTabContent from './ScheduleTabContent'
// import ConnectionsTabContent from './ConnectionsTabContent'
// import NotificationsTabContent from './NotificationsTabContent'

// ** Styles
import '@styles/react/libs/flatpickr/flatpickr.scss'
import '@styles/react/pages/page-account-settings.scss'
import { useDispatch, useSelector } from 'react-redux'
import ScoolsPlansList from './schoolsPlans'
import PaymentGateways from './paymentGateways'
import { getSchoolSettings } from './store'
import BillingTabContent from './BillingTabContent'

const AccountSettings = () => {
  // ** States
  const [activeTab, setActiveTab] = useState('1')
  const search = useLocation().search;
  const tabId = new URLSearchParams(search).get('tab');
  const paymentMethod = new URLSearchParams(search).get('paymentMethod');
  const schoolSettings = useSelector((state) => state.schoolAdminSchoolSettings)
  const isSubscriptionExpired = useSelector((state) => state.auth.isSubscriptionExpired)
  const dispatch = useDispatch()

  const toggleTab = tab => {
    setActiveTab(tab)
  }

  useEffect(() => {
    dispatch(getSchoolSettings())
  }, [])

  if (schoolSettings.isSettingsLoading) {
    return (
      <Fragment>
        <Row>
          <Col xs={12}>
            <Spinner />
          </Col>
        </Row>
      </Fragment>
    )
  }

  return (
    <Fragment>
      {
        isSubscriptionExpired && (
          <Alert color='danger'>
            <div className='alert-body'>
              Доступ до платформи обмежено. Будь ласка оплатіть тарифний план.
            </div>
          </Alert>
        )
      }
      <Row>
        <Col xs={12}>
          <Tabs className='mb-2' activeTab={activeTab} toggleTab={toggleTab} data={schoolSettings} />

          <TabContent activeTab={activeTab}>
            <TabPane tabId='1'>
              <AccountTabContent data={schoolSettings} />
            </TabPane>
            <TabPane tabId='2'>
              <ScheduleTabContent data={schoolSettings} />
            </TabPane>
            <TabPane tabId='3'>
              <ScoolsPlansList data={schoolSettings} />
            </TabPane>
            <TabPane tabId='4'>
              <PaymentGateways data={schoolSettings} />
            </TabPane>
            <TabPane tabId='5'>
              <BillingTabContent data={schoolSettings} />
            </TabPane>
          </TabContent>
        </Col>
      </Row>
    </Fragment>
  )
}

export default AccountSettings
