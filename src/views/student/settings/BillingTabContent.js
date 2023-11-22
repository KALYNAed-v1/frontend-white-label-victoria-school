// ** React Imports
import { Fragment } from 'react'

import PayBalance from './PayBalance'
import PaymentHistory from './PaymentHistory'

const BillingTabContent = ({ store }) => {
  return (
    <Fragment>
      <PayBalance store={store} />
    </Fragment>
  )
}

export default BillingTabContent
