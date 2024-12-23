import moment from 'moment'
// ** React Imports
import { Fragment, createRef, useState } from 'react'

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
  ButtonGroup,
  CardText,
} from 'reactstrap'

// ** Third Party Components
import Select, { components } from 'react-select'
import AsyncSelect from 'react-select/async'

import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import Flatpickr from 'react-flatpickr'

// ** Utils
import { selectThemeColors } from '@utils'

import useApi from '@src/api'

// ** Styles
import '@styles/react/libs/react-select/_react-select.scss'
import '@styles/react/libs/flatpickr/flatpickr.scss'


const FeedbackModal = ({ show, closeModal, classId }) => {
  const [teacherMark, setTeacherMark] = useState(null)
  const [teacherComment, setTeacherComment] = useState(null)
  const [lessonMark, setLessonMark] = useState(null)
  const [lessonComment, setLessonComment] = useState(null)

  const reset = () => {
    setTeacherMark(null)
    setTeacherComment(null)
    setLessonMark(null)
    setLessonComment(null)
  }

  const onSubmit = () => {
    const data = {
      teacherMark,
      teacherComment,
      lessonMark,
      lessonComment
    }

    useApi
      .studentClassCreateLessonFeedback(classId, data)
      .then(res => {
        closeModal()
        reset()
      })
      .catch(err => {
        toast.error(err.response.data.message || err, {
          duration: 5000
        })
      })
  }

  return (
    <Fragment>
      <Modal isOpen={show} toggle={closeModal} className='modal-dialog-centered modal-lg'>
        <ModalHeader className='bg-transparent' toggle={closeModal}></ModalHeader>
        <ModalBody className='px-sm-5 mx-50 pb-5'>
          <div className='text-center mb-2'>
            <h1 className='mb-1'>Залиште свій відгук</h1>
          </div>
          
          <Row className='gy-1 pt-75'>
            <Col xs='12'>
              <CardText>Оцініть якість уроку:</CardText>
              <ButtonGroup className='mb-1'>
                <Button color='primary' outline onClick={() => setLessonMark(1)} active={lessonMark === 1}>
                  1
                </Button>
                <Button color='primary' outline onClick={() => setLessonMark(2)} active={lessonMark === 2}>
                  2
                </Button>
                <Button color='primary' outline onClick={() => setLessonMark(3)} active={lessonMark === 3}>
                  3
                </Button>
                <Button color='primary' outline onClick={() => setLessonMark(4)} active={lessonMark === 4}>
                  4
                </Button>
                <Button color='primary' outline onClick={() => setLessonMark(5)} active={lessonMark === 5}>
                  5
                </Button>
              </ButtonGroup>
            </Col>
            
            {
              lessonMark && lessonMark < 3 ? (
                <Col xs={12}>
                  <Label className='form-label'>
                    Коментар до оцінки:
                  </Label>
                  <Input 
                    type='textarea' 
                    id='lessonComment' 
                    rows='5' 
                    placeholder='Введіть коментар'
                    value={lessonComment}
                    onChange={(e) => { setLessonComment(e.target.value) }}
                  />
                </Col>
              ) : null
            }

            <Col xs='12'>
              <CardText>Оцініть роботу вчителя:</CardText>
              <ButtonGroup className='mb-1'>
                <Button color='primary' outline onClick={() => setTeacherMark(1)} active={teacherMark === 1}>
                  1
                </Button>
                <Button color='primary' outline onClick={() => setTeacherMark(2)} active={teacherMark === 2}>
                  2
                </Button>
                <Button color='primary' outline onClick={() => setTeacherMark(3)} active={teacherMark === 3}>
                  3
                </Button>
                <Button color='primary' outline onClick={() => setTeacherMark(4)} active={teacherMark === 4}>
                  4
                </Button>
                <Button color='primary' outline onClick={() => setTeacherMark(5)} active={teacherMark === 5}>
                  5
                </Button>
              </ButtonGroup>
            </Col>
            
            {
              teacherMark && teacherMark < 3 ? (
                <Col xs={12}>
                  <Label className='form-label' for='language'>
                    Коментар до оцінки:
                  </Label>
                  <Input 
                    type='textarea' 
                    id='teacherComment' 
                    rows='5' 
                    placeholder='Введіть коментар'
                    value={teacherComment}
                    onChange={(e) => { setTeacherComment(e.target.value) }}
                  />
                </Col>
              ) : null
            }
            <Col xs={12} className='text-center mt-2 pt-50'>
              <Button className='me-1' color='primary' onClick={onSubmit}>
                Відправити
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

export default FeedbackModal
