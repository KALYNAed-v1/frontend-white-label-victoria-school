import React, { useEffect } from 'react'
import { useDispatch, useSelector } from "react-redux"
import { Modal, ModalBody, ModalFooter, Button, Col, Row } from 'reactstrap'

import Spinner from '@src/@core/components/spinner/Loading-spinner'
import { getClassWhiteboard, closeModal, setClassWhiteboard } from './store'

const WhiteboardModal = ({ classId }) => {
  const dispatch = useDispatch()
  const store = useSelector(state => state.teacherClassWhiteboard)

  useEffect(() => {
    if (store.isModalOpened) {
      dispatch(getClassWhiteboard(classId))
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

  // const handleChange = (elements) => {
  //   if (JSON.stringify(elements) !== JSON.stringify(store.data)) {
  //     console.log('fired', JSON.stringify(elements) !== JSON.stringify(store.data))
  //     // dispatch(setClassWhiteboard({
  //     //   classId,
  //     //   operations: elements
  //     // }))
  //   }
  // }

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
              <div style={{ height: "90vh", position: 'fixed', inset: 0 }}>
                
              </div>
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