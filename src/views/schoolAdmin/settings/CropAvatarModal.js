import { useState, useRef } from 'react'
import ReactCrop, { centerCrop, makeAspectCrop } from 'react-image-crop'
import { Button, Modal, ModalHeader, ModalBody, ModalFooter } from 'reactstrap'

import 'react-image-crop/src/ReactCrop.scss'

const CropAvatarModal = (props) => {
  const [crop, setCrop] = useState()
  const [completedCrop, setCompletedCrop] = useState()
  const imgRef = useRef(null)
  const [scale] = useState(1)
  const [rotate] = useState(0)
  const [aspect] = useState(1 / 1)

  console.log(completedCrop, props.image)

  function centerAspectCrop(
    mediaWidth,
    mediaHeight,
    aspect
  ) {
    return centerCrop(
      makeAspectCrop(
        {
          unit: '%',
          width: 90
        },
        aspect,
        mediaWidth,
        mediaHeight
      ),
      mediaWidth,
      mediaHeight
    )
  }

  function onImageLoad(e) {
    if (aspect) {
      const { width, height } = e.currentTarget
      setCrop(centerAspectCrop(width, height, aspect))
    }
  }

  return (
    <Modal
      isOpen={props.isOpened}
      toggle={() => props.toggleModal()}
      className='modal-dialog-centered modal-lg'
    >
      <ModalHeader toggle={() => props.toggleModal()}>
        
      </ModalHeader>
      <ModalBody>
        {!!props.image && (
          <ReactCrop
            crop={crop}
            onChange={(_, percentCrop) => setCrop(percentCrop)}
            onComplete={(c) => setCompletedCrop(c)}
            aspect={aspect}
            style={{
              display: 'block',
              marginLeft: 'auto',
              marginRight: 'auto'
            }}
          >
            <img
              ref={imgRef}
              alt="Crop me"
              src={props.image}
              style={{ transform: `scale(${scale}) rotate(${rotate}deg)` }}
              width='100%'
              onLoad={onImageLoad}
            />
          </ReactCrop>
        )}
      </ModalBody>
      <ModalFooter>
        <Button color='primary' onClick={() => {}} outline>
          Підтвердити
        </Button>
      </ModalFooter>
    </Modal>
  )
}

export default CropAvatarModal
