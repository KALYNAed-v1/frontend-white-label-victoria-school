import { useDispatch, useSelector } from "react-redux"
// ** Reactstrap Imports
import { Card, CardHeader, CardTitle, CardBody, Row, Col } from 'reactstrap'

import Spinner from '@src/@core/components/spinner/Loading-spinner'
import StatsHorizontalUsersActivity from '@components/widgets/stats/StatsHorizontalUsersActivity'
import { Fragment, useEffect } from "react"
import { TrendingUp, Users } from "react-feather"


const AnalyticsMarathons = (props) => {
  const dispatch = useDispatch()

  let marathons = 0
  let marathonsMembers = 0

  return (
    <Fragment>
      <Row>
        <Col lg='6' sm='6'>
          <StatsHorizontalUsersActivity isLoading={false} icon={<TrendingUp size={21} />} color='success' stats={marathons.toString()} statTitle='Марафони' />
        </Col>
        <Col lg='6' sm='6'>
          <StatsHorizontalUsersActivity isLoading={false} icon={<Users size={21} />} color='success' stats={marathonsMembers.toString()} statTitle='Учасники марафонів' />
        </Col>
      </Row>
    </Fragment>
  )
}

export default AnalyticsMarathons
