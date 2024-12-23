import { Fragment, useState, createRef } from "react"


import { Button, Col, Input, Label, Modal, ModalBody, ModalHeader, Row } from "reactstrap"

import useApi from '@src/api'

const UploadDocument = ({ userId, show, closeModal, reloadTable }) => {
  const [name, setName] = useState('')
  const [file, setFile] = useState(null)
  const [fileName, setFileName] = useState(null)
  const [fileMime, setFileMime] = useState(null)
  const [isUploading, setUploading] = useState(false)
  const [openForStudent, setOpenForStudent] = useState(false)

  const fileInputRef = createRef()

  const onChangeFileInput = (e) => {
    const reader = new FileReader(),
      files = e.target.files

      setFileName(files[0].name)
      setFileMime(files[0].type)

    reader.onload = function () {
      setFile(reader.result)
    }

    reader.readAsDataURL(files[0])
  }


  const onSubmit = () => {
    setUploading(true)
    useApi
      .schoolAdminLessonsStudentsDocumentsCreate(userId, {
        mimeType: fileMime,
        content: file,
        name,
        openForUser: openForStudent
      })
      .then(res => {
        if (res.data.success) {
          setName('')
          setFile(null)
          setFileName(null)
          setFileMime(null)
          setUploading(false)
          closeModal()
          reloadTable()
        }
      })
      .catch(err => {
        setUploading(false)
      })
  }

  return (
    <Fragment>
      <Modal isOpen={show} toggle={closeModal} className='modal-dialog-centered modal-lg'>
        <ModalHeader className='bg-transparent' toggle={closeModal}></ModalHeader>
        <ModalBody className='px-sm-5 mx-50 pb-5'>
          <div className='text-center mb-2'>
            <h1 className='mb-1'>Завантаження документа</h1>
          </div>
          
          <Row tag='form' className='gy-1 pt-75'>
            <Col xs={12}>
              <Label className='form-label' for='name'>
                Назва документа
              </Label>
              <Input
                name={`name`}
                type='text'
                id={`name`}
                placeholder=''
                onChange={(e) => {
                  setName(e.target.value)
                }}
                value={name}
                className='mb-2'
              />
            </Col>
          
            <Col xs={12}>
              <Label className='form-label' for='file'>
                Оберіть файл
              </Label>
              <Input id='file' type="file" ref={fileInputRef} onChange={onChangeFileInput} />
            </Col>

            <Col xs={12}>
              <div className='form-check mb-1'>
                <Input
                  type='radio'
                  value='card'
                  id='card-radio'
                  name='openForStudent'
                  checked={!openForStudent}
                  onChange={() => setOpenForStudent(false)}
                  disabled={false}
                />
                <Label className='form-check-label' for='card-radio'>
                  Прихований від студента
                </Label>
              </div>
              <div className='form-check mb-1'>
                <Input
                  type='radio'
                  value='bank-account'
                  id='bank-account-radio'
                  name='openForStudent'
                  checked={openForStudent}
                  onChange={() => setOpenForStudent(true)}
                />
                <Label className='form-check-label' for='bank-account-radio'>
                  Відкритий для студента
                </Label>
              </div>
            </Col>
            
            <Col xs={12} className='text-center mt-2 pt-50'>
              <Button className='me-1' color='primary' onClick={onSubmit} disabled={isUploading}>
                Завантажити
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

export default UploadDocument
