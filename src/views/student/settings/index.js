// ** React Imports
import { Fragment, useState, useEffect } from 'react'

// ** Reactstrap Imports
import { Row, Col, TabContent, TabPane } from 'reactstrap'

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
  const [activeTab, setActiveTab] = useState('1')
  const store = useSelector(state => state.auth)
  const { user } = store

  const toggleTab = tab => {
    setActiveTab(tab)
  }

  useEffect(() => {
    //axios.get('/account-setting/data').then(response => setData(response.data))
  }, [])

  return (
    <Fragment>
      <Row>
        <Col xs={12}>
          <Tabs className='mb-2' activeTab={activeTab} toggleTab={toggleTab} />

          <TabContent activeTab={activeTab}>
            <TabPane tabId='1'>
              <AccountTabContent data={user} />
            </TabPane>
            <TabPane tabId='2'>
              <SecurityTabContent />
            </TabPane>
            <TabPane tabId='3'>
              <BillingTabContent store={store} />
            </TabPane>
          </TabContent>
        </Col>
      </Row>
    </Fragment>
  )
}

export default AccountSettings
