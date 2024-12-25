// ** React Imports
import { Fragment, useEffect, useState } from 'react'

// ** Reactstrap Imports
import {
  Card,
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
import { useForm, Controller } from 'react-hook-form'
//import { useNavigate } from 'react-router-dom'
import Select, { components } from 'react-select'
import Avatar from '@components/avatar'

// ** Utils

import useApi from '@src/api'

// ** Utils
import { selectThemeColors } from '@utils'

// ** Styles
import '@styles/react/libs/react-select/_react-select.scss'
import { useDispatch } from 'react-redux'

const AddCourseModal = (props) => {
  const show = props.show || false
  const dispatch = useDispatch()

  const [stepByStep, setStepByStep] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [courses, setCourses] = useState([])

  // ** Hooks
  const {
    control,
    //setError,
    handleSubmit,
    formState: { errors }
  } = useForm({  })

  useEffect(() => {
    if (props.marathonId) {
      loadCourses()
    }
  }, [props.marathonId])

  const onSubmit = data => {
    const sendData = {
      courseId: selectedCourse,
      stepByStep
    }

    useApi
      .schoolAdminMarathonsCoursesAdd(props.marathonId, sendData)
      .then((res) => {
        props.closeModal()
        
        toast.success(`Курс успішно додано до марафону`, {
          duration: 5000
        })
        dispatch(props.getMarathonsCourses(props.marathonId))
      })
      .catch(err => {
        console.log(err)
        toast.error(err.response.data.message || err, {
          duration: 5000
        })
      })
  }

  const loadCourses = () => {
    setSelectedCourse(null)

    return useApi
      .schoolAdminMarathonsCoursesToAdd(props.marathonId, {})
      .then((res) => {
        setCourses(res.data.data.map((item) => {
          item.value = item.id
          item.label = `${ item.name }`
          return item;
        }))
      })
      .catch(err => {
        toast.error(err.response.data.message || err, {
          duration: 5000
        })
      })
  }

  const CourseOptionComponent = ({ data, ...props }) => {
    return (
      <components.Option {...props}>
        <div className='d-flex flex-wrap align-items-center'>
          { data.cover ? 
            (<Avatar className='my-0 me-1' size='sm' img={data.cover.originalUrl} />) :
            (<Avatar className='my-0 me-1' size='sm' initials content={`${data.label}`} />)
          }
          <div>{`${data.label}`}</div>
        </div>
      </components.Option>
    )
  }

  return (
    <Fragment>
      <Modal isOpen={show} toggle={props.closeCreateModal} className='modal-dialog-centered modal-lg'>
        <ModalHeader className='bg-transparent' toggle={props.closeCreateModal}></ModalHeader>
        <ModalBody className='px-sm-5 mx-50 pb-5'>
          <div className='text-center mb-2'>
            <h1 className='mb-1'>Додавання курсу</h1>
          </div>
          
          <Row tag='form' className='gy-1 pt-75' onSubmit={handleSubmit(onSubmit)}>
            <Col xs={12}>
              <Label className='form-label' for='price'>
                Оберіть курс
              </Label>
              <Select
                defaultOptions
                isClearable={false}
                name='db-react-select'
                className='react-select'
                classNamePrefix='select'
                onChange={(v) => {
                  setSelectedCourse(v.id)
                }}
                theme={selectThemeColors}
                options={courses}
                components={{
                  Option: CourseOptionComponent
                }}
              />
            </Col>

            <Col xs={12}>
              <div className='form-check form-check-inline'>
                <Input
                  type='checkbox'
                  id='basic-cb-unchecked'
                  value={stepByStep}
                  onChange={(e) => setStepByStep(e.target.checked)}
                />
                <Label for='basic-cb-unchecked' className='form-check-label'>
                  Уроки "крок за кроком"
                </Label>
              </div>
            </Col>

            <Col xs={12} className='text-center mt-2 pt-50'>
              <Button type='submit' className='me-1' color='primary'>
                Додати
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

export default AddCourseModal
