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
  FormFeedback
} from 'reactstrap'

// ** Third Party Components
import toast from 'react-hot-toast'
import { useForm } from 'react-hook-form'
import AsyncSelect from 'react-select/async'
import { components } from 'react-select'
import Avatar from '@components/avatar'
import { selectThemeColors } from '@utils'


import useApi from '@src/api'

// ** Styles
import '@styles/react/libs/react-select/_react-select.scss'
import { useDispatch } from 'react-redux'
import { getLessonsStudentsDetailClasses } from './store'

const defaultValues = {
  name: '',
  duration: ''
}


const ChangeClassNameModal = (props) => {
  const show = props.show || false
  const selectedClass = props.selectedClass || null
  const [className, setClassName] = useState(props.selectedClass?.name || '')

  const dispatch = useDispatch()

  // ** Hooks
  const {
    control,
    //setError,
    handleSubmit,
    formState: { errors },
    reset,
    setValue
  } = useForm({ defaultValues })

  const onSubmit = data => {
    console.log(props.selectedClass.id, className)
    useApi
      .schoolAdminChangeClassName(props.selectedClass.id, className)
      .then(res => {
        setClassName(null)
        props.closeModal()
        dispatch(getLessonsStudentsDetailClasses(props.studentId))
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
            <h1 className='mb-1'>Змінити назву класу</h1>
          </div>
          <Row tag='form' className='gy-1 pt-75' onSubmit={handleSubmit(onSubmit)}>
            <Col xs={12}>
              <Label className='form-label' for='username'>
                Введіть назву класу
              </Label>
              <Input 
                type='text'
                name='className'
                defaultValue={props.selectedClass ? props.selectedClass.name : ''}
                value={className}
                onChange={(e) => {
                  setClassName(e.target.value)
                }}
              />
            </Col>
            
            <Col xs={12} className='text-center mt-2 pt-50'>
              <Button type='submit' className='me-1' color='primary'>
                Зберегти
              </Button>
              <Button type='reset' color='secondary' outline onClick={() => {
                setClassName('')
                props.closeModal()
              }}>
                Відмінити
              </Button>
            </Col>
          </Row>
        </ModalBody>
      </Modal>
    </Fragment>
  )
}

export default ChangeClassNameModal
