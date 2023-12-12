// ** React Imports
import { Fragment } from 'react'

import PayBalance from './PayBalance'
import PlatformPlans from './platformPlans'

const BillingTabContent = ({ data, paymentMethod }) => {
  return (
    <Fragment>
      <PayBalance store={data} selectedPaymentMethod={paymentMethod} />
      <PlatformPlans store={data} />
    </Fragment>
  )
}

export default BillingTabContent
