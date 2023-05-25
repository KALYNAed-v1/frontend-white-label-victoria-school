// ** React Imports
import { Fragment } from 'react'
import Cropper from "react-cropper"

// ** Reactstrap Imports
import {
  Row,
  Col,
  Modal,
  Input,
  Label,
  Button,
  ModalBody,
  ModalHeader
} from 'reactstrap'

// ** Styles
import '@styles/react/libs/react-select/_react-select.scss'

const CreateCourseCropModal = (props) => {

  const show = props.show || false
  // const [avatar, setAvatar] = useState('')

  return (
    <Fragment>
      <Modal isOpen={show} toggle={props.closeModal} className='modal-dialog-centered modal-lg'>
        <ModalHeader className='bg-transparent' toggle={props.closeModal}></ModalHeader>
        <ModalBody className='px-sm-5 mx-50 pb-5'>
          <div className='text-center mb-2'>
            <h1 className='mb-1'>Зображення курсу</h1>
          </div>
          
          <Row className='gy-1 pt-75'>
            <Col xs={12}>
              <Cropper
                // style={{ maxWidth: "600px", height: "400px" }}
                ref={props.cropper}
                src={props.image}
                aspectRatio={1 / 1}
                cropend={() => {}}
              />
            </Col>
            
            <Col xs={12} className='text-center mt-2 pt-50'>
              <Button type='submit' className='me-1' color='primary' onClick={props.closeModal}>
                Готово
              </Button>
            </Col>
          </Row>
        </ModalBody>
      </Modal>
    </Fragment>
  )
}

export default CreateCourseCropModal
