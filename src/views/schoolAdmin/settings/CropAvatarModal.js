import { useState, useRef, useEffect } from 'react'
import ReactCrop, { centerCrop, makeAspectCrop } from 'react-image-crop'
import { Button, Modal, ModalHeader, ModalBody, ModalFooter } from 'reactstrap'
import { useDispatch } from 'react-redux'
import toast from 'react-hot-toast'

import 'react-image-crop/src/ReactCrop.scss'

import useApi from '@src/api'

function centerAspectCrop(
  mediaWidth,
  mediaHeight,
  aspect
) {
  return centerCrop(
    makeAspectCrop(
      {
        unit: '%',
        width: 90,
      },
      aspect,
      mediaWidth,
      mediaHeight,
    ),
    mediaWidth,
    mediaHeight,
  )
}

const CropAvatarModal = (props) => {
  const dispatch = useDispatch()
  const [crop, setCrop] = useState()
  const imgRef = useRef(null)
  const [completedCrop, setCompletedCrop] = useState()
  const [aspect] = useState(4 / 4)

  useEffect(() => {
    setCrop(undefined)
  }, [props.image])


  function onImageLoad(e) {
    if (aspect) {
      const { width, height } = e.currentTarget
      setCrop(centerAspectCrop(width, height, aspect))
    }
  }

  function getCroppedImage(crop) {
    const image = imgRef.current

    const canvas = document.createElement('canvas')
    canvas.width = crop.width
    canvas.height = crop.height

    const ctx = canvas.getContext('2d');

    const scaleX = image.naturalWidth / image.width;
    const scaleY = image.naturalHeight / image.height;

    const pixelRatio = window.devicePixelRatio;

    canvas.width = Math.floor(crop.width * scaleX * pixelRatio);
    canvas.height = Math.floor(crop.height * scaleY * pixelRatio);

    ctx.scale(pixelRatio, pixelRatio);
    ctx.imageSmoothingQuality = 'high';

    const cropX = crop.x * scaleX;
    const cropY = crop.y * scaleY;

    const centerX = image.naturalWidth / 2;
    const centerY = image.naturalHeight / 2;

    ctx.save();

    // 5) Move the crop origin to the canvas origin (0,0)
    ctx.translate(-cropX, -cropY);
    // 4) Move the origin to the center of the original position
    ctx.translate(centerX, centerY);
  
    // 1) Move the center of the image to the origin (0,0)
    ctx.translate(-centerX, -centerY);

    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, image.naturalWidth, image.naturalHeight);
    ctx.drawImage(
      image,
      0,
      0,
      image.naturalWidth,
      image.naturalHeight,
      0,
      0,
      image.naturalWidth,
      image.naturalHeight
    );

    ctx.restore();

    return canvas.toDataURL('image/jpeg')
  }

  const onSubmit = (content, mime) => {
    // dispatch(uploadLogo({
    //   mime, content
    // }))

    useApi
      .schoolAdminUploadAvatar({
        content, mime
      })
      .then(res => {
        // dispatch(handleLogin({
        //   user: res.data.data.user
        // }))
        
        toast.success('Дані успішно оновлено', {
          duration: 5000
        })

        setTimeout(() => {
          props.toggleModal()
          window.location.reload()
        }, 2000)
      })
      .catch(err => {
        toast.error(err.response.data.message || err, {
          duration: 5000
        })
      })
  }


  return (
    <Modal
      isOpen={props.isOpened}
      toggle={() => props.toggleModal()}
      className='modal-dialog-centered modal-lg'
    >
      <ModalHeader toggle={() => props.toggleModal()}>
        
      </ModalHeader>
      <ModalBody
        style={{
          display: 'block',
          marginLeft: 'auto',
          marginRight: 'auto'
        }}
      >
        {!!props.image && (
          <ReactCrop
            crop={crop}
            onChange={(_, percentCrop) => setCrop(percentCrop)}
            onComplete={(c) => setCompletedCrop(c)}
            aspect={aspect}
          >
            <img
              ref={imgRef}
              alt="Crop me"
              src={props.image}
              height={'650'}
              onLoad={onImageLoad}
            />
          </ReactCrop>
        )}
      </ModalBody>
      <ModalFooter>
        <Button color='primary' onClick={() => {
          const cropped = getCroppedImage(completedCrop)
          const mime = cropped.split(';')[0].replace('data:', '')
          
          onSubmit(cropped, mime)
        }} outline>
          Підтвердити
        </Button>
      </ModalFooter>
    </Modal>
  )
}

export default CropAvatarModal
