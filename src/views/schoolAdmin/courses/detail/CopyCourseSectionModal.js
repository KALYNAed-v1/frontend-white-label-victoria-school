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

const CopyCourseSectionModal = ({ courseSection, closeModal, getCourse }) => {
  const show = courseSection !== null
  const dispatch = useDispatch()

  const [selectedCourse, setSelectedCourse] = useState(null)
  const [courses, setCourses] = useState([])

  const {
    control,
    //setError,
    handleSubmit,
    formState: { errors }
  } = useForm({  })

  useEffect(() => {
    if (courseSection && courseSection.id) {
      loadCourses()
    }
  }, [courseSection])

  const onSubmit = data => {
    const sendData = {
      courseId: selectedCourse,
      courseSectionId: courseSection.id,
    }

    useApi
      .schoolAdminCoursesSectionCopy(sendData)
      .then((res) => {
        closeModal()
        getCourse()

        toast.success(`Розділ успішно скопійовано`, {
          duration: 5000
        })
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
      .schoolAdminCoursesCopyMove()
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
      <Modal isOpen={show} toggle={closeModal} className='modal-dialog-centered modal-lg'>
        <ModalHeader className='bg-transparent' toggle={closeModal}></ModalHeader>
        <ModalBody className='px-sm-5 mx-50 pb-5'>
          <div className='text-center mb-2'>
            <h1 className='mb-1'>Копіювання розділу уроків</h1>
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

            <Col xs={12} className='text-center mt-2 pt-50'>
              <Button type='submit' className='me-1' color='primary'>
                Копіювати
              </Button>
              <Button type='reset' color='secondary' outline onClick={closeModal}>
                Відмінити
              </Button>
            </Col>
          </Row>
        </ModalBody>
      </Modal>
    </Fragment>
  )
}

export default CopyCourseSectionModal
