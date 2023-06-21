// ** React Imports
import { Fragment, useState } from 'react'

import { useForm, Controller } from 'react-hook-form'
import 'cleave.js/dist/addons/cleave-phone.us'

// ** Reactstrap Imports
import { Row, Col, Form, Card, Input, Label, Button, CardBody, CardTitle, CardHeader, FormFeedback } from 'reactstrap'

//import toast from 'react-hot-toast'

import { selectThemeColors } from '@utils'

//import useApi from '@src/api'
import { useDispatch } from 'react-redux'
import Select from 'react-select'
import '@styles/react/libs/react-select/_react-select.scss'
import { updateCourse } from './store'

const statusOptions = [{ value: 'en', label: 'English' }]

const MainInfoTabs = ({ data }) => {
  const dispatch = useDispatch()

  // ** Hooks
  const defaultValues = {
    name: data.name || '',
    description: data.description || ''
  }
  const {
    control,
    setError,
    handleSubmit,
    formState: { errors }
  } = useForm({ defaultValues })

  // ** States
  const [cover, setCover] = useState(data.cover.originalUrl)

  const onChange = e => {
    const reader = new FileReader(),
      files = e.target.files
    reader.onload = function () {
      setCover(reader.result)
    }
    reader.readAsDataURL(files[0])
  }

  const onSubmit = newData => {
    if (Object.values(newData).every(field => field.length > 0)) {
      dispatch(updateCourse({
        courseId: data.id,
        params: {
          name: newData.name,
          description: newData.description
        }
      }))

      // useApi
      //   .schoolAdminSettingsSetInfo(newData.firstName, newData.lastName, newData.email)
      //   .then(res => {
      //     dispatch(handleLogin({
      //       user: res.data.data.user
      //     }))
          
      //     toast.success('Дані успішно оновлено', {
      //       duration: 5000
      //     })
      //   })
      //   .catch(err => {
      //     toast.error(err.response.data.message || err, {
      //       duration: 5000
      //     })
      //   })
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
    // setAvatar(require('@src/assets/images/avatars/avatar-blank.png').default)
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
              <img className='rounded me-50' src={cover} alt='Generic placeholder image' height='163' width='100' />
            </div>
            <div className='d-flex align-items-end mt-75 ms-1'>
              <div>
                <Button tag={Label} className='mb-75 me-75' size='sm' color='primary'>
                  Завантажити
                  <Input type='file' onChange={onChange} hidden accept='image/*' />
                </Button>
                <Button className='mb-75' color='secondary' size='sm' outline onClick={handleImgReset}>
                  Скинути
                </Button>
                <p className='mb-0'>Дозволені формати JPG, GIF або PNG. Максимальний розмір 800kB</p>
              </div>
            </div>
          </div>
          <Form className='mt-2 pt-50' onSubmit={handleSubmit(onSubmit)}>
            <Row>
              <Col sm='6' className='mb-1'>
                <Label className='form-label' for='name'>
                  Назва
                </Label>
                <Controller
                  name='name'
                  control={control}
                  render={({ field }) => (
                    <Input id='name' placeholder='Назва курсу' invalid={errors.name && true} {...field} />
                  )}
                />
                {errors && errors.name && <FormFeedback>Поле заповнено невірно</FormFeedback>}
              </Col>
              <Col sm='6' className='mb-1'>
                <Label className='form-label' for='email'>
                  Мова
                </Label>
                <Select
                  id='language'
                  isClearable={false}
                  className='react-select'
                  classNamePrefix='select'
                  options={statusOptions}
                  theme={selectThemeColors}
                  defaultValue={statusOptions[0]}
                />
              </Col>
              <Col sm='12' className='mb-1'>
                <Label className='form-label' for='email'>
                  Опис
                </Label>
                <Controller
                  name='description'
                  control={control}
                  render={({ field }) => (
                    <Input {...field} type='textarea' id='description' rows='5' placeholder='Введіть опис курсу' invalid={errors.description && true} />
                  )}
                />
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
    </Fragment>
  )
}

export default MainInfoTabs
