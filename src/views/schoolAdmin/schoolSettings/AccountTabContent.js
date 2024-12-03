// ** React Imports
import { Fragment, useEffect, useState } from 'react'

import { useForm, Controller } from 'react-hook-form'
import 'cleave.js/dist/addons/cleave-phone.us'

// ** Reactstrap Imports
import { Row, Col, Form, Card, Input, Label, Button, CardBody, CardTitle, CardHeader, FormFeedback, Spinner } from 'reactstrap'

import CropAvatarModal from './CropAvatarModal'
import { useDispatch } from 'react-redux'
import { updateSchoolSettings } from './store'
import { selectThemeColors } from '@utils'
import Select from 'react-select'

const defaultAvatar = require('@src/assets/images/avatars/avatar-blank.png').default

const statusOptions = [
  { value: 1, label: 'З тарифами та оплатою' },
  { value: 2, label: 'З тарифами, але без оплати' },
  { value: 0, label: 'Без тарифів' }
]

const AccountTabs = ({ data }) => {
  const dispatch = useDispatch()

  // ** Hooks
  const defaultValues = {
    name: data && data.settings ? data.settings.account.name : ''
  }

  const {
    control,
    handleSubmit,
    formState: { errors }
  } = useForm({ defaultValues })

  // ** States
  const [tmpLogo, setTmpLogo] = useState(null)
  const [isCropAvatarModalOpened, setCropAvatarModalOpened] = useState(false)
  const [planType, setPlanType] = useState(1)

  const onChange = e => {
    const reader = new FileReader(),
      files = e.target.files
    reader.onload = function () {
      setTmpLogo(reader.result)
      setCropAvatarModalOpened(true)
    }
    reader.readAsDataURL(files[0])
  }

  useEffect(() => {
    if (data && data.settings) {
      setPlanType(data.settings.account.plansType)
    }
  }, [data])

  const onSubmit = newData => {
    dispatch(updateSchoolSettings({
      ...newData,
      plansType: planType
    }))
  }

  return (
    <Fragment>
      <Card>
        <CardHeader className='border-bottom'>
          <CardTitle tag='h4'>Основні налаштування</CardTitle>
        </CardHeader>
        <CardBody className='py-2 my-25'>
          <div className='d-flex'>
            <div className='me-25'>
              <img
                className='rounded me-50'
                src={data.settings && data.settings.account && data.settings.account.logo ? data.settings.account.logo.originalUrl : defaultAvatar}
                alt='Generic placeholder image'
                height='100'
                width='100'
              />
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
                <Label className='form-label' for='name'>
                  Назва школи
                </Label>
                <Controller
                  name='name'
                  control={control}
                  render={({ field }) => (
                    <Input id='name' placeholder='John' invalid={errors.name && true} {...field} />
                  )}
                />
                {errors && errors.name && <FormFeedback>Поле заповнено невірно</FormFeedback>}
              </Col>

              <Col sm='6' className='mb-1'>
                <Label className='form-label' for='name'>
                  Тип оплати для студентів
                </Label>
                <Select
                  id='planType'
                  isClearable={false}
                  className='react-select'
                  classNamePrefix='select'
                  options={statusOptions}
                  theme={selectThemeColors}
                  value={statusOptions[statusOptions.findIndex(i => i.value === planType)]}
                  onChange={(e) => {
                    setPlanType(e.value)
                  }}
                />
              </Col>
              
              <Col className='mt-2' sm='12'>
                {
                  data.isSettingsUpdating ? (
                    <Button.Ripple outline color='primary' disabled>
                      <Spinner color='red' size='sm' />
                    </Button.Ripple>
                  ) : (
                    <Button type='submit' className='me-1' color='primary' >
                      Зберегти зміни
                    </Button>
                  )
                }
              </Col>
            </Row>
          </Form>
        </CardBody>
      </Card>
      <CropAvatarModal
        isOpened={isCropAvatarModalOpened}
        toggleModal={setCropAvatarModalOpened}
        image={tmpLogo}
      />
    </Fragment>
  )
}

export default AccountTabs
