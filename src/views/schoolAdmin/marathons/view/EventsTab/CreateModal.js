// ** React Imports
import { Fragment, useState } from 'react'

// ** Reactstrap Imports
import {
  Row,
  Col,
  Modal,
  Input,
  Label,
  Button,
  ModalBody,
  ModalHeader,
} from 'reactstrap'

import Flatpickr from 'react-flatpickr'

import toast from 'react-hot-toast'
import useApi from '@src/api'
import { useDispatch } from 'react-redux'
import { getMarathonsEvents } from './store'

import '@styles/react/libs/flatpickr/flatpickr.scss'


const CreateModal = (props) => {
  const show = props.show || false
  const dispatch = useDispatch()
  const [name, setName] = useState('')
  const [link, setLink] = useState('')
  const [date, setDate] = useState(null)


  const onSubmit = () => {
    useApi
      .schoolAdminMarathonsCreateEvent(props.marathonId, { name, link, date })
      .then(res => {
        props.closeModal()
        setName('')
        setLink('')
        setDate(null)
        toast.success('Подію успішно додано', {
          duration: 5000
        })
        dispatch(getMarathonsEvents(props.marathonId))
      })
      .catch(err => {
        console.log(err)
        toast.error(err.response.data.message || err, {
          duration: 5000
        })
      })
  }

  return (
    <Fragment>
      <Modal isOpen={show} toggle={props.closeModal} className='modal-dialog-centered modal-lg'>
        <ModalHeader className='bg-transparent' toggle={props.closeModal}></ModalHeader>
        <ModalBody className='px-sm-5 mx-50 pb-5'>
          <div className='text-center mb-2'>
            <h1 className='mb-1'>Створення події</h1>
          </div>
          
          <Row className='gy-1 pt-75'>
            <Col xs={12}>
              <Label className='form-label' for='name'>
                Назва події:
              </Label>
              <Input 
                id='name' 
                placeholder='Введіть назву події' 
                type="name"
                value={name}
                onChange={(e) => { setName(e.target.value) }}
              />
            </Col>

            <Col xs={12}>
              <Label className='form-label' for='link'>
                Посилання:
              </Label>
              <Input 
                id='link' 
                placeholder='Введіть посилання на подію' 
                type="text"
                value={link}
                onChange={(e) => { setLink(e.target.value) }}
              />
            </Col>

            <Col xs={12}>
              <Label className='form-label' for='date'>
                Час події
              </Label>
              <Flatpickr
                required
                id='date'
                name='date'
                className='form-control'
                onChange={d => setDate(d[0])}
                value={date}
                options={{
                  enableTime: true,
                  dateFormat: 'Y-m-d H:i',
                  time_24hr: true
                }}
              />
            </Col>
            
            <Col xs={12} className='text-center mt-2 pt-50'>
              <Button className='me-1' color='primary' onClick={onSubmit}>
                Створити
              </Button>
              <Button type='reset' color='secondary' outline onClick={props.closeModal}>
                Відмінити
              </Button>
            </Col>
          </Row>
        </ModalBody>
      </Modal>
    </Fragment>
  )
}

export default CreateModal
