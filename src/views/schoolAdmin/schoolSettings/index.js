// ** React Imports
import { Fragment, useState, useEffect } from 'react'

// ** Reactstrap Imports
import { Row, Col, TabContent, TabPane } from 'reactstrap'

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
import { useSelector } from 'react-redux'
import ScoolsPlansList from './schoolsPlans'

const AccountSettings = () => {
  // ** States
  const [activeTab, setActiveTab] = useState('1')
  // const user = useSelector(state => state.auth.user)
  const school = useSelector((state) => state.auth.school)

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
              <AccountTabContent data={school} />
            </TabPane>
            <TabPane tabId='2'>
              <ScheduleTabContent />
            </TabPane>
            <TabPane tabId='3'>
              <ScoolsPlansList />
            </TabPane>
          </TabContent>
        </Col>
      </Row>
    </Fragment>
  )
}

export default AccountSettings
