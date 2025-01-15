import { Fragment, useEffect, useState } from "react"
import { useDispatch, } from "react-redux"
import { Button, ButtonGroup, Card, CardBody, CardText, Col, Input, Modal, ModalBody, ModalFooter, ModalHeader, Row } from "reactstrap"
import Avatar from '@components/avatar'

import { endGroupLesson, setEndGroupLessonModalOpened } from '../store'

const EndGroupLessonModal = ({ store }) => {
  const dispatch = useDispatch()
  const [selectedUsers, setSelectedUsers] = useState([])
  const [marks, setMarks] = useState({})

  useEffect(() => {
    if (!store.isEndGroupLessonModalOpened) {
      setSelectedUsers([])
      setMarks({})
    }
  }, [store.isEndGroupLessonModalOpened])

  const checkUser = (userId) => {
    return (e) => {
      if (e.target.checked) {
        setSelectedUsers([userId].concat(selectedUsers))
      } else {
        setSelectedUsers(selectedUsers.filter(su => parseInt(su) !== parseInt(userId)))
      }
    }
  }

  const setUserMark = (userId, mark) => {
    return (e) => {
      setMarks({
        ...marks,
        [userId]: mark
      })
    }
  }

  return (
    <Modal
        isOpen={store.isEndGroupLessonModalOpened}
        toggle={() => dispatch(setEndGroupLessonModalOpened(false))}
        className={`modal-dialog-centered modal-lg`}
        scrollable
      >
        <ModalHeader toggle={() => dispatch(setEndGroupLessonModalOpened(false))}>
          Відмітьте учнів, що були присутніми
        </ModalHeader>
        <ModalBody>
          <Card className='card-employee-task'>
            <CardBody>
              {store.class.group.groupUsers.map((gu) => {
                return (
                  <Fragment>
                    <div key={`${gu.user.id}`} className='employee-task d-flex justify-content-between align-items-center'>
                    <div className='d-flex'>
                      <div className='my-auto'>
                        <h6 className='mb-0'>{`${gu.user.firstName} ${gu.user.lastName}`}</h6>
                        <small>{gu.user.email}</small>
                      </div>
                    </div>
                    <div className='d-flex align-items-center'>
                      <div className='form-check form-check-inline'>
                        <Input type='checkbox' checked={selectedUsers.includes(gu.user.id)} onChange={checkUser(gu.user.id) } />
                      </div>
                    </div>
                  </div>
                  {
                    selectedUsers.includes(gu.user.id) && (
                      <Row className='gy-1'>
                        <Col xs='12'>
                          <CardText>Оцініть роботу учня:</CardText>
                          <ButtonGroup className='mb-1'>
                            <Button color='primary' outline onClick={() => setUserMark(gu.user.id, 1)} active={marks[gu.user.id] && marks[gu.user.id] === 1}>
                              1
                            </Button>
                            <Button color='primary' outline onClick={() => setUserMark(gu.user.id, 2)} active={marks[gu.user.id] && marks[gu.user.id] === 2}>
                              2
                            </Button>
                            <Button color='primary' outline onClick={() => setUserMark(gu.user.id, 3)} active={marks[gu.user.id] && marks[gu.user.id] === 3}>
                              3
                            </Button>
                            <Button color='primary' outline onClick={() => setUserMark(gu.user.id, 4)} active={marks[gu.user.id] && marks[gu.user.id] === 4}>
                              4
                            </Button>
                            <Button color='primary' outline onClick={() => setUserMark(gu.user.id, 5)} active={marks[gu.user.id] && marks[gu.user.id] === 5}>
                              5
                            </Button>
                          </ButtonGroup>
                        </Col>
                      </Row>
                    )
                  }
                  </Fragment>
                )
              })}
            </CardBody>
          </Card>
        </ModalBody>
        <ModalFooter>
          <Button
            color='primary'
            onClick={() => dispatch(endGroupLesson({ classId: store.class.id, students: selectedUsers, marks, callback: () => {
                          dispatch(setEndGroupLessonModalOpened(false))
                        } }))}
            outline
          >
            Завершити урок
          </Button>
        </ModalFooter>
      </Modal>
  )
}

export default EndGroupLessonModal