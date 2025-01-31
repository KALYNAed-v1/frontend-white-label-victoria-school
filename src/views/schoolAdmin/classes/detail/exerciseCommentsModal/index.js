import moment from 'moment'
// ** React Imports
import { Fragment, createRef, useEffect, useState } from 'react'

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
  ModalFooter
} from 'reactstrap'

// ** Third Party Components
import Spinner from '@src/@core/components/spinner/Loading-spinner'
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

const ExerciseCommentsModal = ({ classId, exerciseId, lessonId, closeModal, receiverId }) => {
  const [isLoading, setLoading] = useState(true)
  const [isSending, setSending] = useState(false)
  const [commentText, setCommentText] = useState(null)
  const [comments, setComments] = useState([])
  const [sendToAll, setSendToAll] = useState(false)

  useEffect(() => {
    if (exerciseId) {
      loadComments()
    }
  }, [exerciseId])

  const reset = () => {
    setLoading(true)
    setSending(false)
    setSendToAll(false)
    setCommentText(null)
    setComments([])
  }

  const loadComments = () => {
    useApi.schoolAdminClassExerciseComments(classId, exerciseId, { lessonId, isHomework: false, receiverId }).then((res) => {
      setComments(res.data.data.comments)
      setLoading(false)
    })
  }

  const onSubmit = () => {
    setSending(true)

    useApi
      .schoolAdminClassExerciseCommentsCreate(classId, exerciseId, {
        lessonId,
        commentText,
        receiverId: sendToAll ? null : receiverId,
        isHomework: false
      })
      .then(res => {
        closeModal()
        reset()
        setSending(false)
      })
      .catch(err => {
        setSending(false)
        toast.error(err.response.data.message || err, {
          duration: 5000
        })
      })
  }

  const renderComment = (comment) => (
    <div className='d-flex align-items-start mb-1'>
      <div className='profile-user-info w-100'>
        <div className='d-flex align-items-center justify-content-between'>
          <h6 className='mb-0'>{comment.user ? `${comment.user.firstName} ${comment.user.lastName}` : `Deleted`}</h6>
          
        </div>
        <small>{comment.comment}</small>
      </div>
    </div>
  )

  const renderLoader = () => (
    <Spinner />
  )

  return (
    <Fragment>
      <Modal scrollable isOpen={exerciseId} toggle={closeModal} className='modal-dialog-centered modal-lg' backdrop={'static'}>
        <ModalHeader className='bg-transparent' toggle={closeModal}>Коментарі до вправи</ModalHeader>
        <ModalBody className='mx-50 pb-5'>
          <Row className='gy-1 pt-75'>
            { isLoading ? renderLoader() : comments.map(renderComment) }
          </Row>
        </ModalBody>
        { !isLoading && (<ModalFooter>
          <Col xs={12}>
            <Label className='form-label' for='language'>
              Коментар:
            </Label>
            <Input 
              type='textarea' 
              id='teacherComment' 
              rows='2' 
              placeholder='Введіть коментар'
              value={commentText}
              onChange={(e) => { setCommentText(e.target.value) }}
            />
          </Col>
            {
              receiverId ? (
                <Col xs={12} className='mt-2 pt-50'>
                  <Row>
                    <Col xs={6} className='text-start mt-2 pt-50'>
                      <div className='form-check form-switch'>
                        <Input
                          type='switch' 
                          // defaultChecked={false}
                          id={`send-to-all`}
                          name={`send-to-all`}
                          checked={sendToAll}
                          onChange={(e) => {
                            setSendToAll(e.target.checked)
                          }}
                        />
                        <Label for={`send-to-all`} className='form-check-label'>
                          Надіслати всім?
                        </Label>
                      </div>
                    </Col>
                    <Col xs={6} className='text-end mt-2 pt-50'>
                    <Button disabled={isSending} className='me-1' color='primary' onClick={onSubmit}>
                      Відправити
                    </Button>
                    </Col>
                  </Row>
                </Col>
              ) : (
                <Col xs={12} className='text-center mt-2 pt-50'>
                  <Button disabled={isSending} className='me-1' color='primary' onClick={onSubmit}>
                      Відправити
                  </Button>
                </Col>
              )
            }
              
            
        </ModalFooter>) 
      }
      </Modal>
    </Fragment>
  )
}

export default ExerciseCommentsModal
