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
import useApi from '@src/api'
import { useDispatch } from 'react-redux'
import { getMarathonsMembers } from './store'


const CreateModal = (props) => {
  const show = props.show || false
  const dispatch = useDispatch()
  const [email, setEmail] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')


  const onSubmit = () => {
    useApi
      .schoolAdminMarathonsCreateUser(props.marathonId, { email, firstName, lastName })
      .then(res => {
        props.closeModal()
        setEmail('')
        setFirstName('')
        setLastName('')
        toast.success('Учасника успішно додано', {
          duration: 5000
        })
        dispatch(getMarathonsMembers(props.marathonId))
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
            <h1 className='mb-1'>Створення учасника</h1>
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

            <Col xs={12}>
              <Label className='form-label' for='lastName'>
                Прізвище:
              </Label>
              <Input 
                id='lastName' 
                placeholder='Введіть прізвище' 
                type="text"
                value={lastName}
                onChange={(e) => { setLastName(e.target.value) }}
              />
            </Col>

            <Col xs={12}>
              <Label className='form-label' for='firstName'>
                Імʼя:
              </Label>
              <Input 
                id='firstName' 
                placeholder='Введіть імʼя' 
                type="text"
                value={firstName}
                onChange={(e) => { setFirstName(e.target.value) }}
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
