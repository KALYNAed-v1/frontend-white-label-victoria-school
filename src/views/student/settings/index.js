// ** React Imports
import { Fragment, useState, useEffect } from 'react'

// ** Reactstrap Imports
import { Row, Col, TabContent, TabPane } from 'reactstrap'
import { useLocation } from "react-router-dom"

// ** Demo Components
import Tabs from './Tabs'
// import Breadcrumbs from '@components/breadcrumbs'
// import BillingTabContent from './BillingTabContent'
import AccountTabContent from './AccountTabContent'
import SecurityTabContent from './SecurityTabContent'
import BillingTabContent from './BillingTabContent'
// import ConnectionsTabContent from './ConnectionsTabContent'
// import NotificationsTabContent from './NotificationsTabContent'

// ** Styles
import '@styles/react/libs/flatpickr/flatpickr.scss'
import '@styles/react/pages/page-account-settings.scss'
import { useSelector } from 'react-redux'

const AccountSettings = () => {
  // ** States
  const search = useLocation().search;
  const tabId = new URLSearchParams(search).get('tab');
  const paymentMethod = new URLSearchParams(search).get('paymentMethod');
  const [activeTab, setActiveTab] = useState('1')
  const store = useSelector(state => state.auth)
  const { user, school } = store

  const toggleTab = tab => {
    setActiveTab(tab)
  }

  useEffect(() => {
    if (tabId) {
      setActiveTab(tabId.toString())
    }
  }, [tabId])

  return (
    <Fragment>
      <Row>
        <Col xs={12}>
          <Tabs className='mb-2' activeTab={activeTab} toggleTab={toggleTab} user={user} school={school}/>

          <TabContent activeTab={activeTab}>
            <TabPane tabId='1'>
              <AccountTabContent data={user} />
            </TabPane>
            <TabPane tabId='2'>
              <SecurityTabContent />
            </TabPane>

            {
              user.role === 'student' && school.plansType === 1 ? (
                <TabPane tabId='3'>
                  <BillingTabContent store={store} paymentMethod={paymentMethod} />
                </TabPane>
              ) : null
            }
            
          </TabContent>
        </Col>
      </Row>
    </Fragment>
  )
}

export default AccountSettings
