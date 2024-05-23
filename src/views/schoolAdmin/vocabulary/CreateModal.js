import { Fragment, useState } from 'react'
import {
  Row,
  Col,
  Modal,
  Input,
  Label,
  Button,
  ModalBody,
  ModalHeader,
} from 'reactstrap'
import { useDispatch, useSelector } from 'react-redux'
import toast from 'react-hot-toast'

import useApi from '@src/api'

import { getVocabulary, toggleCreateModal } from './store'

const VocabularyCreateModal = ({ store }) => {
  const dispatch = useDispatch()

  const [phrase, setPhrase] = useState('')
  const [translation, setTranslation] = useState('')
  const [customTranslation, setCustomTranslation] = useState('')
  const [isCreating, setIsCreating] = useState(false)

  const closeModal = () => {
    setIsCreating(false)
    setPhrase('')
    setTranslation('')
    setCustomTranslation('')

    dispatch(toggleCreateModal(false))
  }

  const onSubmit = e => {
    setIsCreating(true)
  
    useApi.schoolAdminVocabularyCreate({
      phrase,
      translation,
      customTranslation,
      userId: store.params.userId
    })
      .then((res) => {
        toast.success('Успішно додано до словника.', {
          duration: 5000
        })
        closeModal()
        dispatch(getVocabulary())
      })
      .catch(err => {
        setIsCreating(false)

        if (err && err.response && err.response.data && err.response.data.message) {
          toast.error(err.response.data.message, {
            duration: 5000
          })
        } else {
          toast.error('Сталась помилка. Спробуйте ще раз.', {
            duration: 5000
          })
        }
        
      })
  }


  return (
    <Fragment>
      <Modal isOpen={store.isCreateModalOpened} toggle={() => dispatch(toggleCreateModal(false))} className='modal-dialog-centered modal-lg'>
        <ModalHeader className='bg-transparent' toggle={() => dispatch(toggleCreateModal(false))}></ModalHeader>
        <ModalBody className='px-sm-5 mx-50 pb-5'>
          <div className='text-center mb-2'>
            <h1 className='mb-1'>Додати слово в словник</h1>
          </div>
          
          <Row tag='form' className='gy-1 pt-75'>
            <Col xs={12}>
              <Label className='form-label' for='username'>
                Слово/фраза:
              </Label>
              <Input
                id="phrase"
                name="phrase"
                type="text"
                value={phrase}
                onChange={(e) => {
                  setPhrase(e.target.value)
                }}
              />
            </Col>

            <Col xs={12}>
              <Label className='form-label' for='username'>
                Переклад:
              </Label>
              <Input
                id="translation"
                name="translation"
                type="text"
                value={translation}
                onChange={(e) => {
                  setTranslation(e.target.value)
                }}
              />
            </Col>

            <Col xs={12}>
              <Label className='form-label' for='username'>
                Свій варіант:
              </Label>
              <Input
                id="customTranslation"
                name="customTranslation"
                type="text"
                value={customTranslation}
                onChange={(e) => {
                  setCustomTranslation(e.target.value)
                }}
              />
            </Col>
            
            <Col xs={12} className='text-center mt-2 pt-50'>
              <Button type='submit' className='me-1' color='primary' disabled={isCreating} onClick={onSubmit}>
                Додати
              </Button>
            </Col>
          </Row>
        </ModalBody>
      </Modal>
    </Fragment>
  )
}

export default VocabularyCreateModal
