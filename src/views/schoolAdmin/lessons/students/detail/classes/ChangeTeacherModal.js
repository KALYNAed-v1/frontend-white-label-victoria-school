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


const ChangeTeacherModal = (props) => {
  const show = props.show || false
  const studentId = props.studentId || null
  const [selectedTeacher, setSelectedTeacher] = useState(null)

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

  const loadTeachers = (q) => {
    return useApi
      .schoolAdminLessonsGroupsTeachersToAttach({ q })
      .then(res => {
        return res.data.data.map((user) => {
          user.value = user.id
          user.label = `${ user.firstName } ${ user.lastName }`
          return user;
        })
      })
      .catch(err => {
        console.log(err)
      })
  }

  const onSubmit = data => {
    data.teacherId = selectedTeacher
    data.studentId = studentId

    useApi
      .schoolAdminLessonsStudentsClassesChangeTeacher(studentId, props.selectedClass, data)
      .then(res => {
        reset({
          name: '',
          duration: ''
        })
        setSelectedTeacher(null)
        props.closeModal()
        dispatch(getLessonsStudentsDetailClasses(studentId))
      })
      .catch(err => {
        toast.error(err.response.data.message || err, {
          duration: 5000
        })
      })
  }

  const TeacherComponent = ({ data, ...props }) => {
    return (
      <components.Option {...props}>
        <div className='d-flex flex-wrap align-items-center'>
          { data.avatar ? 
            (<Avatar className='my-0 me-1' size='sm' img={data.avatar.originalUrl} />) :
            (<Avatar className='my-0 me-1' size='sm' initials content={`${data.firstName} ${data.lastName}`} />)
          }
          <div>{`${data.firstName} ${data.lastName}`}</div>
        </div>
      </components.Option>
    )
  }

  return (
    <Fragment>
      <Modal isOpen={show} toggle={props.closeModal} className='modal-dialog-centered modal-lg'>
        <ModalHeader className='bg-transparent' toggle={props.closeModal}></ModalHeader>
        <ModalBody className='px-sm-5 mx-50 pb-5'>
          <div className='text-center mb-2'>
            <h1 className='mb-1'>Змінити вчителя</h1>
          </div>
          <Row tag='form' className='gy-1 pt-75' onSubmit={handleSubmit(onSubmit)}>
            <Col xs={12}>
              <Label className='form-label' for='username'>
                Оберіть вчителя
              </Label>
              <AsyncSelect
                defaultOptions
                isClearable={false}
                name='db-react-select'
                className='react-select'
                classNamePrefix='select'
                onChange={(v) => { 
                  setSelectedTeacher(v.id) 
                }}
                theme={selectThemeColors}
                loadOptions={(q) => loadTeachers(q)}
                components={{
                  Option: TeacherComponent
                }}
              />
            </Col>
            
            <Col xs={12} className='text-center mt-2 pt-50'>
              <Button type='submit' className='me-1' color='primary'>
                Зберегти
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

export default ChangeTeacherModal
