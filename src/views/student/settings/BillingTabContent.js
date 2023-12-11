// ** React Imports
import { Fragment } from 'react'

import PayBalance from './PayBalance'
import PaymentHistory from './PaymentHistory'

const BillingTabContent = ({ store, paymentMethod }) => {
  return (
    <Fragment>
      <PayBalance store={store} selectedPaymentMethod={paymentMethod} />
    </Fragment>
  )
}

export default BillingTabContent
