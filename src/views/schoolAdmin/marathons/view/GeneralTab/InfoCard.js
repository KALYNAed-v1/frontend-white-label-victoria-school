import moment from 'moment'
// ** React Imports
import { Fragment } from 'react'
// ** Reactstrap Imports
import { Card, CardBody, Button, Badge } from 'reactstrap'

// ** Styles
import '@styles/react/libs/react-select/_react-select.scss'
import { useDispatch } from 'react-redux'
import { activateMarathons, deactivateMarathons, payMarathons } from '../store'

const InfoCard = ({ marathon, openUpdateModal }) => {
  const dispatch = useDispatch()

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
      paymentStatus = <Badge color="success">Оплачений</Badge>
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
                  <span className='fw-bolder me-25'>Квота:</span>
                  <span>{marathon.membersLimit } учасників</span>
                </li>
                <li className='mb-75'>
                  <span className='fw-bolder me-25'>Початок марафону:</span>
                  <span>{ moment(marathon.startAt).format('DD.MM.YYYY HH:mm') }</span>
                </li>
                {/* <li className='mb-75'>
                  <span className='fw-bolder me-25'>Закінчення марафону:</span>
                  <span>{ moment(marathon.endAt).format('DD.MM.YYYY HH:mm') }</span>
                </li> */}
                <li className='mb-75'>
                  <span className='fw-bolder me-25'>Статус:</span>
                  {status}
                </li>
                {
                  marathon.platformPlan && (
                    <li className='mb-75'>
                      <span className='fw-bolder me-25'>Вартість:</span>
                      {`${ parseFloat(marathon.platformPlan.price * marathon.membersLimit).toFixed(2) } UAH/місяць`}
                    </li> 
                  )
                }
                <li className='mb-75'>
                  <span className='fw-bolder me-25'>Статус оплати:</span>
                  {paymentStatus}
                </li>

                { marathon.paymentStatus === 'paid' && (
                    <li className='mb-75'>
                      <span className='fw-bolder me-25'>Оплачений до:</span>
                      <span>{ moment(marathon.expiredAt).format('DD.MM.YYYY HH:mm') }</span>
                    </li>
                  )
                }   
              </ul>
            ) : null}
          </div>
          <div className='d-flex justify-content-center pt-2'>
            {
              marathon.paymentStatus !== 'paid' && (
                <Button color='primary' onClick={() => openUpdateModal()}>
                  Редагувати
                </Button>
              )
            }

            {
              marathon.paymentStatus !== 'paid' && (
                <Button className='ms-1' color='danger' outline onClick={() => {
                  dispatch(payMarathons(marathon.id))
                }}>
                  Оплатити
                </Button>
              )
            }

            {
              marathon.paymentStatus === 'paid' && marathon.status !== 'active' ? (
                <Button className='ms-1' color='danger' outline onClick={() => {
                  dispatch(activateMarathons(marathon.id))
                }}>
                  Запустити
                </Button>
              ) : null
            }

            {
              marathon.paymentStatus === 'paid' && marathon.status === 'active' ? (
                <Button className='ms-1' color='danger' outline onClick={() => {
                  dispatch(deactivateMarathons(marathon.id))
                }}>
                  Призупинити
                </Button>
              ) : null
            }
            
            {/* <Button className='ms-1' color='danger' outline onClick={() => {}}>
              Видалити
            </Button> */}
          </div>
        </CardBody>
      </Card>
      
    </Fragment>
  )
}

export default InfoCard
