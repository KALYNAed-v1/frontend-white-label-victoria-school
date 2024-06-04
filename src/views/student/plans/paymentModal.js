import { Button, Modal, ModalHeader, ModalBody, ModalFooter } from 'reactstrap'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useDispatch } from 'react-redux'

import toast from 'react-hot-toast'

import useApi from '@src/api'
import { setAmountToPay, setSelectedPlanToPay, togglePaymentModal } from './store'

const PaymentModal = ({ opened, schoolPackId, toggleModal, amountToPay }) => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [loadingFondyLink, setLoadingFondyLink] = useState(false)
  const [loadingWayforpayLink, setLoadingWayforpayLink] = useState(false)

  const getWayforpayLink = () => {
    setLoadingWayforpayLink(true)

    useApi.studentGetWayforpayLink(amountToPay, schoolPackId)
      .then((response) => {
        if (response.data.success) {
          dispatch(setAmountToPay(null))
          dispatch(setSelectedPlanToPay(null))
          dispatch(togglePaymentModal(false))

          setTimeout(() => {
            window.location.href = response.data.data.url
          }, 50)
        } else {
          toast.error(response.data.error || 'Щось пішло не так... Спробуйте ще раз.', {
            duration: 5000
          })
        }
      })
      .catch((e) => {
        toast.error('Щось пішло не так... Спробуйте ще раз.', {
          duration: 5000
        })
      })
      .finally(() => {
        setLoadingWayforpayLink(false)
      })
  }

  const getFondyLink = () => {
    setLoadingFondyLink(true)

    useApi.studentGetFondyLink(amountToPay, schoolPackId)
      .then((response) => {
        if (response.data.success) {
          dispatch(setAmountToPay(null))
          dispatch(setSelectedPlanToPay(null))
          dispatch(togglePaymentModal(false))

          setTimeout(() => {
            window.location.href = response.data.data.url
          }, 50)
        } else {
          toast.error(response.data.error || 'Щось пішло не так... Спробуйте ще раз.', {
            duration: 5000
          })
        }
      })
      .catch((e) => {
        toast.error('Щось пішло не так... Спробуйте ще раз.', {
          duration: 5000
        })
      })
      .finally(() => {
        setLoadingFondyLink(false)
      })
  }

  return (
    <Modal
        isOpen={opened}
        toggle={() => toggleModal(false)}
        className={'modal-dialog-centered'}
      >
        <ModalHeader toggle={() => toggleModal(false)}>
          Недостатньо коштів на балансі
        </ModalHeader>
        <ModalBody>
          Поповніть свій баланс зручним для вас способом, використовуючи кнопки нижче.
        </ModalBody>
        <ModalFooter className={'modal-dialog-centered'}  >
          <Button color='primary' disabled={loadingWayforpayLink} onClick={() => {
            getWayforpayLink()
          }} outline>
            Оплата онлайн
          </Button>
          <Button color='primary' onClick={() => {
            toggleModal(false)
            navigate('/settings?tab=3&paymentMethod=bank-account')
          }} outline>
            На розрахунковий рахунок
          </Button>
        </ModalFooter>
      </Modal>
  )
}

export default PaymentModal