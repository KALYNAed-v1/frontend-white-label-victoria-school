import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

import useApi from '@src/api'
import Spinner from '@src/@core/components/spinner/Loading-spinner'

const MySwal = withReactContent(Swal)

const SettingsPaymentWayforpayCheck = () => {
  const [isLoading, setIsLoading] = useState(false)
  const { orderId } = useParams()

  const getStatus = (orderId) => {
    setIsLoading(true)

    useApi.schoolAdminGetWayforpayOrderStatus(orderId)
      .then((response) => {
        if (response.data.success) {
          if (response.data.data.status === 'paid') {
            MySwal.fire({
              icon: 'success',
              title: 'Успіх!',
              text: 'Ваш платіж успішно зараховано.',
              allowOutsideClick: false,
              allowEscapeKey: false,
              allowEnterKey: false,
              customClass: {
                confirmButton: 'btn btn-success'
              },
              didClose: () => {
                setTimeout(() => {
                  window.location.href = '/'
                }, 50)
              }
            })
          }

          if (response.data.data.status === 'processing') {
            setTimeout(() => {
              getStatus(orderId)
            }, 5000)
          }
        }
      })
      .catch((e) => {
        MySwal.fire({
          icon: 'error',
          title: 'Помилка!',
          text: 'Виникла помилка при оплаті. Спробуйте ще раз.',
          allowOutsideClick: false,
          allowEscapeKey: false,
          allowEnterKey: false,
          customClass: {
            confirmButton: 'btn btn-error'
          },
          didClose: () => {
            setTimeout(() => {
              window.location.href = '/school-settings'
            }, 50)
          }
        })
      })
  }

  useEffect(() => {
    if (orderId) {
      getStatus(orderId)
    }
  }, [orderId])

  
  if (isLoading) {
    return (
      <Spinner />
    )
  }

  return null
}

export default SettingsPaymentWayforpayCheck