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
import AsyncSelect from 'react-select/async'
import Avatar from '@components/avatar'

// ** Utils

import useApi from '@src/api'

// ** Utils
import { selectThemeColors } from '@utils'

// ** Styles
import '@styles/react/libs/react-select/_react-select.scss'
import { useDispatch } from 'react-redux'
import { getCourseLesson } from './store'

const MoveLessonExerciseModal = (props) => {
  const show = props.show || false
  const dispatch = useDispatch()

  const [selectedCourse, setSelectedCourse] = useState(null)
  const [selectedCourseSection, setSelectedCourseSection] = useState(null)
  const [selectedCourseLesson, setSelectedCourseLesson] = useState(null)
  const [selectedLessonSection, setSelectedLessonSection] = useState(null)

  const [courses, setCourses] = useState([])
  const [coursesSections, setCoursesSections] = useState([])
  const [coursesLessons, setCoursesLessons] = useState([])
  const [lessonsSections, setLessonsSections] = useState([])


  // ** Hooks
  const {
    control,
    //setError,
    handleSubmit,
    formState: { errors }
  } = useForm({  })

  useEffect(() => {
    loadCourses()
  }, [])

  useEffect(() => {
    if (selectedCourse) {
      loadCourseSections()
    }
  }, [selectedCourse])

  useEffect(() => {
    if (selectedCourseSection) {
      loadCourseSectionLessons()
    }
  }, [selectedCourseSection])

  useEffect(() => {
    if (selectedCourseLesson) {
      loadCourseLessonSections()
    }
  }, [selectedCourseLesson])

  const onSubmit = data => {
    const sendData = {
      courseId: selectedCourse,
      courseSectionId: selectedCourseSection,
      lessonId: selectedCourseLesson,
      lessonSectionId: selectedLessonSection,
      exerciseId: props.exerciseId
    }

    useApi
      .schoolAdminCoursesLessonsExerciseMove(sendData)
      .then((res) => {
        props.closeModal()
        props.getCourseLesson()
        toast.success(`Вправу успішно скопійовано`, {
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
    setCoursesSections([])
    setCoursesLessons([])
    setLessonsSections([])
    
    setSelectedCourse(null)
    setSelectedCourseSection(null)
    setSelectedCourseLesson(null)
    setSelectedLessonSection(null)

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

  const loadCourseSections = () => {
    setCoursesLessons([])
    setLessonsSections([])
    
    setSelectedCourseSection(null)
    setSelectedCourseLesson(null)
    setSelectedLessonSection(null)

    useApi
      .schoolAdminCoursesSectionsCopyMove({ courseId: selectedCourse })
      .then((res) => {
        setCoursesSections(res.data.data.map((item) => {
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

  const loadCourseSectionLessons = () => {
    setLessonsSections([])
    
    setSelectedCourseLesson(null)
    setSelectedLessonSection(null)

    useApi
      .schoolAdminCoursesLessonsCopyMove({ courseId: selectedCourse, courseSectionId: selectedCourseSection })
      .then((res) => {
        setCoursesLessons(res.data.data.map((item) => {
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

  const loadCourseLessonSections = () => {
    setSelectedLessonSection(null)
    
    useApi
      .schoolAdminCoursesLessonsSectionsCopyMove({
        courseId: selectedCourse,
        courseSectionId: selectedCourseSection,
        lessonId: selectedCourseLesson
      })
      .then((res) => {
        setLessonsSections(res.data.data.map((item) => {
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

  const CourseSectionOptionComponent = ({ data, ...props }) => {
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

  const CourseLessonOptionComponent = ({ data, ...props }) => {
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
            <h1 className='mb-1'>Перенесення вправи</h1>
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
                  setSelectedCourseSection(null)
                  setCoursesSections([])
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
              <Label className='form-label' for='price'>
                Оберіть розділ курсу
              </Label>
              <Select
                defaultOptions
                isClearable={false}
                isDisabled={!selectedCourse}
                name='db-react-select'
                className='react-select'
                classNamePrefix='select'
                onChange={(v) => {
                  setSelectedCourseLesson(null)
                  setSelectedCourseSection(v.id)

                }}
                theme={selectThemeColors}
                options={coursesSections}
                components={{
                  Option: CourseSectionOptionComponent
                }}
              />
            </Col>

            <Col xs={12}>
              <Label className='form-label' for='price'>
                Оберіть урок курсу
              </Label>
              <Select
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
                options={coursesLessons}
                components={{
                  Option: CourseLessonOptionComponent
                }}
              />
            </Col>

            <Col xs={12}>
              <Label className='form-label' for='price'>
                Оберіть розділ уроку
              </Label>
              <Select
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
                options={lessonsSections}
                components={{
                  Option: CourseLessonSectionOptionComponent
                }}
              />
            </Col>

            <Col xs={12} className='text-center mt-2 pt-50'>
              <Button type='submit' className='me-1' color='primary'>
                Перенести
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

export default MoveLessonExerciseModal
