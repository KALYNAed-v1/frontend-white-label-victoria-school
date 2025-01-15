import { Fragment, useEffect, useState } from "react"
import { useDispatch, } from "react-redux"
import { Button, ButtonGroup, Card, CardBody, CardText, Col, Input, Modal, ModalBody, ModalFooter, ModalHeader, Row } from "reactstrap"
import Avatar from '@components/avatar'

import { endPersonalLesson, setEndPersonalLessonModalOpened } from '../store'

const EndPersonalLessonModal = ({ store }) => {
  const dispatch = useDispatch()
  const [mark, setMark] = useState(null)

  useEffect(() => {
    if (!store.isEndPersonalLessonModalOpened) {
      setMark(null)
    }
  }, [store.isEndPersonalLessonModalOpened])

  return (
    <Modal
        isOpen={store.isEndPersonalLessonModalOpened}
        toggle={() => dispatch(setEndPersonalLessonModalOpened(false))}
        className={`modal-dialog-centered modal-lg`}
        scrollable
      >
        <ModalHeader toggle={() => dispatch(setEndPersonalLessonModalOpened(false))}>
          Оцініть урок
        </ModalHeader>
        <ModalBody>
          <Card className='card-employee-task'>
            <CardBody>
              <Fragment>
                <div key={`${store.class.student.id}`} className='employee-task d-flex justify-content-between align-items-center'>
                <div className='d-flex'>
                  <div className='my-auto'>
                    <h6 className='mb-0'>{`${store.class.student.firstName} ${store.class.student.lastName}`}</h6>
                    <small>{store.class.student.email}</small>
                  </div>
                </div>
              </div>
              <Row className='gy-1'>
                <Col xs='12'>
                  <CardText>Оцініть роботу учня:</CardText>
                  <ButtonGroup className='mb-1'>
                    <Button color='primary' outline onClick={() => setMark(1)} active={mark === 1}>
                      1
                    </Button>
                    <Button color='primary' outline onClick={() => setMark(2)} active={mark === 2}>
                      2
                    </Button>
                    <Button color='primary' outline onClick={() => setMark(3)} active={mark === 3}>
                      3
                    </Button>
                    <Button color='primary' outline onClick={() => setMark(4)} active={mark === 4}>
                      4
                    </Button>
                    <Button color='primary' outline onClick={() => setMark(5)} active={mark === 5}>
                      5
                    </Button>
                  </ButtonGroup>
                </Col>
              </Row>
              </Fragment>
            </CardBody>
          </Card>
        </ModalBody>
        <ModalFooter>
          <Button
            color='primary'
            onClick={() => dispatch(endPersonalLesson({ classId: store.class.id, mark, callback: () => {
                          dispatch(setEndPersonalLessonModalOpened(false))
                        } }))}
            outline
          >
            Завершити урок
          </Button>
        </ModalFooter>
      </Modal>
  )
}

export default EndPersonalLessonModal