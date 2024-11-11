import { Fragment, useState } from "react"
import { Col, Row } from "reactstrap"

import InfoCard from "./InfoCard"
import UpdateModal from "./UpdateModal"

const GeneralTab = ({ store }) => {
  const [isUpdateModalOpened, setIsUpdateModalOpened] = useState(false)

  return (
    <Fragment>
      <div className='app-user-view'>
        <Row>
          <Col xl='5' lg='6' xs={{ order: 1 }} md={{ order: 0, size: 5 }}>
            <InfoCard marathon={store.data} openUpdateModal={() => setIsUpdateModalOpened(true) }/>
          </Col>
          <Col xl='7' lg='6' xs={{ order: 0 }} md={{ order: 1, size: 7 }}>
            
          </Col>
        </Row>
      </div>
      <UpdateModal store={store} show={isUpdateModalOpened} closeModal={() => setIsUpdateModalOpened(false) } />
    </Fragment>
  )
}

export default GeneralTab
