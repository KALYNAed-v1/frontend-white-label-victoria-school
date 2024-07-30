// ** React Imports
import { Fragment, useState } from 'react'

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
import AsyncSelect from 'react-select/async'

// ** Utils

import useApi from '@src/api'

// ** Utils
import { selectThemeColors } from '@utils'

// ** Styles
import '@styles/react/libs/react-select/_react-select.scss'
import { useDispatch } from 'react-redux'
import { getCourseLesson } from './store'

const CopyLessonExerciseModal = (props) => {
  const show = props.show || false
  const dispatch = useDispatch()

  const [selectedCourse, setSelectedCourse] = useState(null)
  const [selectedCourseSection, setSelectedCourseSection] = useState(null)
  const [selectedCourseLesson, setSelectedCourseLesson] = useState(null)
  const [selectedLessonSection, setSelectedLessonSection] = useState(null)


  // ** Hooks
  const {
    control,
    //setError,
    handleSubmit,
    formState: { errors }
  } = useForm({  })

  const onSubmit = data => {

    useApi
      .schoolAdminCreateLessonSection(props.lesson.courseId, props.lesson.id, data)
      .then(() => {
        props.closeCreateModal()
        
        //navigate(`/courses/${res.data.data.course.id}`)
      })
      .catch(err => {
        toast.error(err.response.data.message || err, {
          duration: 5000
        })
      })
  }

  const loadCourses = () => {

  }

  const loadCourseSections = () => {

  }

  const loadCourseSectionLessons = () => {

  }

  const loadCourseLessonSections = () => {

  }

  const CourseOptionComponent = ({ data, ...props }) => {
    return (
      <components.Option {...props}>
        <span className={`bullet bullet-primary bullet-sm me-50`}></span>
        {data.label}
      </components.Option>
    )
  }

  const CourseSectionOptionComponent = ({ data, ...props }) => {
    return (
      <components.Option {...props}>
        <span className={`bullet bullet-primary bullet-sm me-50`}></span>
        {data.label}
      </components.Option>
    )
  }

  const CourseLessonOptionComponent = ({ data, ...props }) => {
    return (
      <components.Option {...props}>
        <span className={`bullet bullet-primary bullet-sm me-50`}></span>
        {data.label}
      </components.Option>
    )
  }

  const CourseLessonSectionOptionComponent = ({ data, ...props }) => {
    return (
      <components.Option {...props}>
        <span className={`bullet bullet-primary bullet-sm me-50`}></span>
        {data.label}
      </components.Option>
    )
  }

  return (
    <Fragment>
      <Modal isOpen={show} toggle={props.closeCreateModal} className='modal-dialog-centered modal-lg'>
        <ModalHeader className='bg-transparent' toggle={props.closeCreateModal}></ModalHeader>
        <ModalBody className='px-sm-5 mx-50 pb-5'>
          <div className='text-center mb-2'>
            <h1 className='mb-1'>Копіювання вправи</h1>
          </div>
          
          <Row tag='form' className='gy-1 pt-75' onSubmit={handleSubmit(onSubmit)}>
            <Col xs={12}>
              <Label className='form-label' for='price'>
                Оберіть курс
              </Label>
              <AsyncSelect
                defaultOptions
                isClearable={false}
                name='db-react-select'
                className='react-select'
                classNamePrefix='select'
                onChange={(v) => {
                  setSelectedCourse(v.id)
                }}
                theme={selectThemeColors}
                loadOptions={(q) => loadCourses(q)}
                components={{
                  Option: CourseOptionComponent
                }}
              />
            </Col>

            <Col xs={12}>
              <Label className='form-label' for='price'>
                Оберіть розділ курсу
              </Label>
              <AsyncSelect
                defaultOptions
                isClearable={false}
                isDisabled={!selectedCourse}
                name='db-react-select'
                className='react-select'
                classNamePrefix='select'
                onChange={(v) => {
                  setSelectedCourseSection(v.id)
                }}
                theme={selectThemeColors}
                loadOptions={(q) => loadCourseSections(q)}
                components={{
                  Option: CourseSectionOptionComponent
                }}
              />
            </Col>

            <Col xs={12}>
              <Label className='form-label' for='price'>
                Оберіть урок курсу
              </Label>
              <AsyncSelect
                defaultOptions
                isClearable={false}
                isDisabled={!selectedCourseSection}
                name='db-react-select'
                className='react-select'
                classNamePrefix='select'
                onChange={(v) => {
                  setSelectedCourseLesson(v.id)
                }}
                theme={selectThemeColors}
                loadOptions={(q) => loadCourseSectionLessons(q)}
                components={{
                  Option: CourseLessonOptionComponent
                }}
              />
            </Col>

            <Col xs={12}>
              <Label className='form-label' for='price'>
                Оберіть розділ уроку
              </Label>
              <AsyncSelect
                defaultOptions
                isClearable={false}
                isDisabled={!selectedCourseLesson}
                name='db-react-select'
                className='react-select'
                classNamePrefix='select'
                onChange={(v) => {
                  setSelectedLessonSection(v.id)
                }}
                theme={selectThemeColors}
                loadOptions={(q) => loadCourseLessonSections(q)}
                components={{
                  Option: CourseLessonSectionOptionComponent
                }}
              />
            </Col>

            <Col xs={12} className='text-center mt-2 pt-50'>
              <Button type='submit' className='me-1' color='primary'>
                Копіювати
              </Button>
              <Button type='reset' color='secondary' outline onClick={props.closeCreateModal}>
                Відмінити
              </Button>
            </Col>
          </Row>
        </ModalBody>
      </Modal>
    </Fragment>
  )
}

export default CopyLessonExerciseModal
