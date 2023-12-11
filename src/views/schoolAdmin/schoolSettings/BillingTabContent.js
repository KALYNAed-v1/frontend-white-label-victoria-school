// ** React Imports
import { Fragment } from 'react'

import PayBalance from './PayBalance'

const BillingTabContent = ({ data, paymentMethod }) => {
  return (
    <Fragment>
      <PayBalance store={data} selectedPaymentMethod={paymentMethod} />
    </Fragment>
  )
}

export default BillingTabContent
