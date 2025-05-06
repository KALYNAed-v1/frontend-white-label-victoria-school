// ** React Imports
import { Fragment, createRef, useState } from 'react'

import { useForm, Controller } from 'react-hook-form'
import 'cleave.js/dist/addons/cleave-phone.us'

// ** Reactstrap Imports
import { Row, Col, Form, Card, Input, Label, Button, CardBody, CardTitle, CardHeader, FormFeedback } from 'reactstrap'

//import toast from 'react-hot-toast'

import { selectThemeColors } from '@utils'

//import useApi from '@src/api'
import { useDispatch, useSelector } from 'react-redux'
import Select from 'react-select'
import '@styles/react/libs/react-select/_react-select.scss'
import { deleteCourse, updateCourse } from './store'
import EditCourseCropModal from './EditCourseCropModal'

const statusOptions = [
  { value: 'en-GB', label: 'English (UK)' }, 
  { value: 'en-US', label: 'English (US)' }, 
  { value: 'pl-PL', label: 'Polish' }, 
  { value: 'fr-FR', label: 'French' },
  { value: 'es-ES', label: 'Spanish'},
  { value: 'uk-UA', label: 'Ukrainian' },
  { value: 'de-DE', label: 'German' },
  { value: 'nl-NL', label: 'Dutch' },
  { value: 'it-IT', label: 'Italian' },
  { value: 'ja-JP', label: 'Japanese' },
  { value: 'yue-HK', label: 'Chinese' },
]

const MainInfoTabs = ({ data }) => {
  const dispatch = useDispatch()
  const { school } = useSelector(state => state.auth)

  // ** Hooks
  const defaultValues = {
    name: data.name || '',
    description: data.description || '',
    language: data.language || 'en-GB',
  }
  const {
    control,
    setError,
    setValue,
    handleSubmit,
    formState: { errors }
  } = useForm({ defaultValues })

  // ** States
  const [cover, setCover] = useState(data.cover.originalUrl)
  const [coverName, setCoverName] = useState('no-image.png')
  const [coverMime, setCoverMime] = useState('image/png')

  const [isCropModalOpened, setCropModalOpened] = useState(false)
  const fileInput = createRef()

  const onChange = e => {
    const reader = new FileReader(),
      files = e.target.files;

    setCoverName(files[0].name)
    setCoverMime(files[0].type)

    reader.onload = function () {
      setCover(reader.result)
      setCropModalOpened(true)
    }
    reader.readAsDataURL(files[0])
  }

  const onSubmit = newData => {
    dispatch(updateCourse({
      courseId: data.id,
      params: {
        name: newData.name,
        description: newData.description,
        language: newData.language,
        cover: {
          content: cover,
          mime: coverMime,
          name: coverName
        }
      }
    }))
  }

  const onDelete = () => {
    dispatch(deleteCourse({
      courseId: data.id
    }))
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
            {
              (school.key == 'tec' && data.isKalynaAcademy) || !data.isKalynaAcademy ? (
                <div className='d-flex align-items-end mt-75 ms-1'>
                  <div>
                    <Button tag={Label} className='mb-75 me-75' size='sm' color='primary'>
                      Завантажити
                      <Input type='file' name='image' id='image' onChange={onChange} ref={fileInput} hidden accept='image/*' />
                    </Button>
                    <p className='mb-0'>Дозволені формати JPG, GIF або PNG. Максимальний розмір 800kB</p>
                  </div>
                </div>
              ) : null
            }
            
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
                  defaultValue={statusOptions.find(option => option.value === data.language)}
                  onChange={value => {
                    setValue('language', value.value)
                  }}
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
              
              {
                (school.key == 'tec' && data.isKalynaAcademy) || !data.isKalynaAcademy ? (
                  <Col className='mt-2' sm='12'>
                    <Button type='submit' className='me-1' color='primary'>
                      Зберегти зміни
                    </Button>
                    <Button onClick={onDelete} outline className='me-1' color='primary'>
                      Видалити курс
                    </Button>
                  </Col>
                ) : null
              }
            </Row>
          </Form>
        </CardBody>
      </Card>
      <EditCourseCropModal
        isOpened={isCropModalOpened}
        toggleModal={() => setCropModalOpened(!isCropModalOpened)}
        image={cover}
        applyCrop={(content, mime, name) => {
          setCover(content)
          setCoverMime(mime)
          setCoverName(name)
        }}
      />
    </Fragment>
  )
}

export default MainInfoTabs
