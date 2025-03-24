import React, { useEffect } from 'react'
import { useDispatch, useSelector } from "react-redux"
import { Modal, ModalBody, ModalFooter, Button, Col, Row } from 'reactstrap'

import WS from '../../../../../@core/ws'

import Spinner from '@src/@core/components/spinner/Loading-spinner'

import { getClassWhiteboard, closeModal, setClassWhiteboard } from './store'

const WhiteboardModal = ({ classId }) => {
  const dispatch = useDispatch()
  const store = useSelector(state => state.schoolAdminClassWhiteboard)

  useEffect(() => {
    if (store.isModalOpened) {
      dispatch(getClassWhiteboard(classId))
      WS.getConnection().on(`class:${classId}:whiteboard`, () => dispatch(getClassWhiteboard(classId)))
    }

    return () => {
      WS.getConnection().off(`class:${classId}:whiteboard`)
    }
  }, [classId, store.isModalOpened])

  useEffect(() => {
    if (store.isModalOpened) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => (document.body.style.overflow = "");
  }, [store.isModalOpened])

  return (
    <Modal
      isOpen={store.isModalOpened}
      toggle={() => dispatch(closeModal())}
      className={`modal-dialog-centered modal-fullscreen`}
    >
      <ModalBody>
        <Row className='gy-1 pt-75'>
          { store.isLoading && store.data.length === 0 ? (
            <Spinner />
          ) : (
            <Col xs={12}>
              
            </Col>
          )}
        </Row>
      </ModalBody>
      <ModalFooter>
        <Button color='primary' onClick={() => dispatch(closeModal())} outline>
          Закрити
        </Button>
      </ModalFooter>
    </Modal>
  )
}

export default WhiteboardModal