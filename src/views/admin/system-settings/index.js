import { Fragment, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Spinner from '@src/@core/components/spinner/Loading-spinner'

import { Row, Col, TabContent, TabPane } from 'reactstrap'

import { getSystemSettings } from './store'
import Tabs from './tabs'
import MaintenanceTabContent from './MaintenanceTabContent'
import FondyTabContent from './FondyTabContent'
import CustomLinksTabContent from './CustomLinksTabContent'

const SystemSettings = () => {
  const [activeTab, setActiveTab] = useState('maintenance')

  const dispatch = useDispatch()
  const store = useSelector((state) => state.adminSystemSettings)

  useEffect(() => {
    dispatch(getSystemSettings())
  }, [])

  const toggleTab = tab => {
    setActiveTab(tab)
  }

  if (store.isLoading) {
    return (
      <Spinner />
    )
  }


  return (
    <Fragment>
      <Row>
        <Col xs={12}>
          <Tabs className='mb-2' activeTab={activeTab} toggleTab={toggleTab} />

          <TabContent activeTab={activeTab}>
            <TabPane tabId='maintenance'>
              <MaintenanceTabContent store={store} />
            </TabPane>
            <TabPane tabId='fondy'>
              <FondyTabContent store={store} />
            </TabPane>
            <TabPane tabId='customLinks'>
              <CustomLinksTabContent store={store} />
            </TabPane>
          </TabContent>
        </Col>
      </Row>
    </Fragment>
  )
}

export default SystemSettings
