// ** React Imports
import { Fragment, useEffect, useState } from 'react'

import { useForm, Controller } from 'react-hook-form'
import 'cleave.js/dist/addons/cleave-phone.us'

// ** Reactstrap Imports
import { Row, Col, Form, Card, Input, Label, Button, CardBody, CardTitle, CardHeader, FormFeedback } from 'reactstrap'

import toast from 'react-hot-toast'

import useApi from '@src/api'
import { useDispatch } from 'react-redux'
import { handleLogin } from '@store/auth'
import CropAvatarModal from './CropAvatarModal'

const AccountTabs = ({ data }) => {
  const dispatch = useDispatch()

  // ** Hooks
  const defaultValues = {
    lastName: data.lastName || '',
    firstName: data.firstName || '',
    email: data.email || '',
    phone: data.phone || '',
    zoomLink: data.zoomLink || ''
  }
  const {
    control,
    setError,
    handleSubmit,
    formState: { errors }
  } = useForm({ defaultValues })

  // ** States
  const [avatar, setAvatar] = useState(require('@src/assets/images/avatars/avatar-blank.png').default)
  const [isCropAvatarModalOpened, setCropAvatarModalOpened] = useState(false)
  const [tmpLogo, setTmpLogo] = useState(null)

  useEffect(() => {
    if (data.avatar && data.avatar.originalUrl !== avatar) {
      setAvatar(data.avatar.originalUrl)
    }
  }, [data])

  const onChange = e => {
    const reader = new FileReader(),
      files = e.target.files
    reader.onload = function () {
      setTmpLogo(reader.result)
      setCropAvatarModalOpened(true)
    }
    reader.readAsDataURL(files[0])
  }

  const onSubmit = newData => {
    if (Object.values(newData).every(field => field.length > 0)) {
      useApi
        .teacherSettingsSetInfo(
          newData.firstName,
          newData.lastName,
          newData.email,
          newData.phone,
          newData.zoomLink
        )
        .then(res => {
          dispatch(handleLogin({
            user: res.data.data.user
          }))
          
          toast.success('Дані успішно оновлено', {
            duration: 5000
          })
        })
        .catch(err => {
          toast.error(err.response.data.message || err, {
            duration: 5000
          })
        })
    } else {
      for (const key in newData) {
        if (newData[key].length === 0) {
          setError(key, {
            type: 'manual'
          })
        }
      }
    }
  }

  const handleImgReset = () => {
    setAvatar(require('@src/assets/images/avatars/avatar-blank.png').default)
  }

  return (
    <Fragment>
      <Card>
        <CardHeader className='border-bottom'>
          <CardTitle tag='h4'>Основна інформація</CardTitle>
        </CardHeader>
        <CardBody className='py-2 my-25'>
          <div className='d-flex'>
            <div className='me-25'>
              <img className='rounded me-50' src={avatar} alt='Generic placeholder image' height='100' width='100' />
            </div>
            <div className='d-flex align-items-end mt-75 ms-1'>
              <div>
                <Button tag={Label} className='mb-75 me-75' size='sm' color='primary'>
                  Завантажити
                  <Input type='file' onChange={onChange} hidden accept='image/*' />
                </Button>
                <p className='mb-0'>Дозволені формати JPG, GIF або PNG. Максимальний розмір 800kB</p>
              </div>
            </div>
          </div>
          <Form className='mt-2 pt-50' onSubmit={handleSubmit(onSubmit)}>
            <Row>
              <Col sm='6' className='mb-1'>
                <Label className='form-label' for='firstName'>
                  Ім'я
                </Label>
                <Controller
                  name='firstName'
                  control={control}
                  render={({ field }) => (
                    <Input id='firstName' placeholder='John' invalid={errors.firstName && true} {...field} />
                  )}
                />
                {errors && errors.firstName && <FormFeedback>Поле заповнено невірно</FormFeedback>}
              </Col>
              <Col sm='6' className='mb-1'>
                <Label className='form-label' for='lastName'>
                  Прізвище
                </Label>
                <Controller
                  name='lastName'
                  control={control}
                  render={({ field }) => (
                    <Input id='lastName' placeholder='Doe' invalid={errors.lastName && true} {...field} />
                  )}
                />
                {errors.lastName && <FormFeedback>Поле заповнено невірно</FormFeedback>}
              </Col>
              <Col sm='6' className='mb-1'>
                <Label className='form-label' for='email'>
                  E-mail
                </Label>
                <Controller
                  name='email'
                  control={control}
                  render={({ field }) => (
                    <Input id='email' placeholder='test@mail.com' invalid={errors.email && true} {...field} />
                  )}
                />
                {errors.email && <FormFeedback>Поле заповнено невірно</FormFeedback>}
              </Col>

              <Col sm='6' className='mb-1'>
                <Label className='form-label' for='phone'>
                  Телефон
                </Label>
                <Controller
                  name='phone'
                  control={control}
                  render={({ field }) => (
                    <Input id='phone' placeholder='380000000000' invalid={errors.phone && true} {...field} />
                  )}
                />
                {errors.phone && <FormFeedback>Поле заповнено невірно</FormFeedback>}
              </Col>

              <Col sm='12' className='mb-1'>
                <Label className='form-label' for='zoomLink'>
                  Посилання на Zoom
                </Label>
                <Controller
                  name='zoomLink'
                  control={control}
                  render={({ field }) => (
                    <Input id='zoomLink' placeholder='https://...' invalid={errors.zoomLink && true} {...field} />
                  )}
                />
                {errors.zoomLink && <FormFeedback>Поле заповнено невірно</FormFeedback>}
              </Col>
              
              <Col className='mt-2' sm='12'>
                <Button type='submit' className='me-1' color='primary'>
                  Зберегти зміни
                </Button>
              </Col>
            </Row>
          </Form>
        </CardBody>
      </Card>
      <CropAvatarModal isOpened={isCropAvatarModalOpened} toggleModal={setCropAvatarModalOpened} image={tmpLogo} />
    </Fragment>
  )
}

export default AccountTabs
