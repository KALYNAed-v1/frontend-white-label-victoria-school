// ** React Imports
import { Fragment } from 'react'

import PayBalance from './PayBalance'
import PaymentHistory from './PaymentHistory'

const BillingTabContent = () => {
  return (
    <Fragment>
      <PayBalance />
      <PaymentHistory />
    </Fragment>
  )
}

export default BillingTabContent
