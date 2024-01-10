import moment from 'moment'
// ** React Imports
import { useState, Fragment } from 'react'
import { useNavigate } from 'react-router-dom'
// ** Reactstrap Imports
import { Row, Col, Card, Form, CardBody, Button, Badge, Modal, Input, Label, ModalBody, ModalHeader } from 'reactstrap'

// ** Third Party Components
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

// ** Utils
import { selectThemeColors } from '@utils'

import useApi from '@src/api'

// ** Styles
import '@styles/react/libs/react-select/_react-select.scss'
import { useDispatch } from 'react-redux'

import { getMarathons } from './store'
import toast from 'react-hot-toast'

const MySwal = withReactContent(Swal)

const InfoCard = ({ marathon, openUpdateModal }) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  let status = null
  let paymentStatus = null

  switch (marathon.status) {
    case 'planned':
      status = <Badge color="info">Запланований</Badge>
    break;

    case 'active':
      status = <Badge color="success">Активний</Badge>
    break;

    case 'canceled':
      status = <Badge color="primary">Відмінений</Badge>
    break;

    case 'finished':
      status = <Badge color="primary">Завершений</Badge>
    break;
  }

  switch (marathon.paymentStatus) {
    case 'pending':
      paymentStatus = <Badge color="warning">Очікується оплата</Badge>
    break;

    case 'paid':
      paymentStatus = <Badge color="success">Активний</Badge>
    break;
  }


  return (
    <Fragment>
      <Card>
        <CardBody>
          <h4 className='fw-bolder border-bottom pb-50 mb-1'>Основна інформація</h4>
          <div className='info-container'>
            {marathon !== null ? (
              <ul className='list-unstyled'>
                <li className='mb-75'>
                  <span className='fw-bolder me-25'>Назва:</span>
                  <span>{marathon.name}</span>
                </li>
                <li className='mb-75'>
                  <span className='fw-bolder me-25'>Опис:</span>
                  <span>{marathon.description}</span>
                </li>
                <li className='mb-75'>
                  <span className='fw-bolder me-25'>Ціна:</span>
                  <span>{ (marathon.price / 100).toFixed(2) } UAH</span>
                </li>
                <li className='mb-75'>
                  <span className='fw-bolder me-25'>Квота:</span>
                  <span>{marathon.membersLimit } учасників</span>
                </li>
                <li className='mb-75'>
                  <span className='fw-bolder me-25'>Початок продажу:</span>
                  <span>{ moment(marathon.startBuyAt).format('DD.MM.YYYY HH:mm') }</span>
                </li>
                <li className='mb-75'>
                  <span className='fw-bolder me-25'>Закінчення продажу:</span>
                  <span>{ moment(marathon.endBuyAt).format('DD.MM.YYYY HH:mm') }</span>
                </li>
                <li className='mb-75'>
                  <span className='fw-bolder me-25'>Початок марафону:</span>
                  <span>{ moment(marathon.startAt).format('DD.MM.YYYY HH:mm') }</span>
                </li>
                <li className='mb-75'>
                  <span className='fw-bolder me-25'>Закінчення марафону:</span>
                  <span>{ moment(marathon.endAt).format('DD.MM.YYYY HH:mm') }</span>
                </li>
                <li className='mb-75'>
                  <span className='fw-bolder me-25'>Статус:</span>
                  {status}
                </li> 
                <li className='mb-75'>
                  <span className='fw-bolder me-25'>Статус оплати:</span>
                  {paymentStatus}
                </li>     
              </ul>
            ) : null}
          </div>
          <div className='d-flex justify-content-center pt-2'>
            <Button color='primary' onClick={() => openUpdateModal()}>
              Редагувати
            </Button>
            <Button className='ms-1' color='danger' outline onClick={() => {}}>
              Видалити
            </Button>
          </div>
        </CardBody>
      </Card>
      
    </Fragment>
  )
}

export default InfoCard
