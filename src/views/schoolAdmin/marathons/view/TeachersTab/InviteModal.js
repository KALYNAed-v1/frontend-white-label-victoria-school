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

import toast from 'react-hot-toast'
import { useDispatch } from 'react-redux'
import useApi from '@src/api'
import { getMarathonsTeachers } from './store'


const InviteModal = (props) => {
  const show = props.show || false
  const dispatch = useDispatch()
  const [email, setEmail] = useState('')


  const onSubmit = () => {
    useApi
      .schoolAdminMarathonsTeachersInvite(props.marathonId, { email})
      .then(res => {
        props.closeModal()
        setEmail('')
        toast.success('Запрошення успішно відправлено', {
          duration: 5000
        })

        dispatch(getMarathonsTeachers(props.marathonId))
      })
      .catch(err => {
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
            <h1 className='mb-1'>Додавання вчителя</h1>
          </div>
          
          <Row className='gy-1 pt-75'>
            <Col xs={12}>
              <Label className='form-label' for='email'>
                Email:
              </Label>
              <Input 
                id='email' 
                placeholder='Введіть Email' 
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value) }}
              />
            </Col>
            
            <Col xs={12} className='text-center mt-2 pt-50'>
              <Button className='me-1' color='primary' onClick={onSubmit}>
                Запросити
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

export default InviteModal
