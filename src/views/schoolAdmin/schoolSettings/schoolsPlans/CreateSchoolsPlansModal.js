// ** React Imports
import { Fragment, useState } from 'react'

// ** Reactstrap Imports
import {
  Card,
  Row,
  Col,
  Modal,
  Input,
  Label,
  Button,
  ModalBody,
  ModalHeader,
  FormFeedback,
  Table,
  UncontrolledDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
  Badge
} from 'reactstrap'

// ** Third Party Components
import toast from 'react-hot-toast'
import { useForm, Controller } from 'react-hook-form'

// ** Utils

import useApi from '@src/api'

// ** Styles
import '@styles/react/libs/react-select/_react-select.scss'
import { Copy, Edit2, MoreVertical, Trash2 } from 'react-feather'

import CreateLessonDurationModal from './CreateLessonDurationModal'
import CreateLessonsPackModal from './CreateLessonsPackModal'


const defaultValues = {
  name: '',
  description: ''
}


const CreateSchoolsPlansModal = (props) => {
  const show = props.show || false
  const settings = props.settings || null

  const [isCreateDurationModalOpened, setCreateDurationModalOpen] = useState(false)
  const [isCreateLessonsPackModalOpened, setCreateLessonsPackModalOpen] = useState(false)
  const [selectedDuration, setSelectedDuration] = useState(null)

  const [durations, setDurations] = useState([])

  // ** Hooks
  const {
    control,
    //setError,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({ defaultValues })

  const onSubmit = data => {
    data.durations = durations

    useApi
      .schoolAdminCreateSchoolsPlans(data)
      .then(() => {
        props.closeCreateModal()
        setDurations([])
        setSelectedDuration(null)
        reset({})
        props.reloadTable()
      })
      .catch(err => {
        console.error(err)
        toast.error(err.response.data.message || err, {
          duration: 5000
        })
      })
  }

  const addDuration = (duration) => {
    setDurations([
      ...durations,
      ...[{ duration, packs: [] }]
    ])
  }

  const removeDuration = (index) => {
    setDurations([...durations.filter((_d, i) => i !== index)])
  }

  const addPack = (durationIndex, count, amount, expire) => {
    setDurations([
      ...durations.map((duration, di) => {
        if (di === durationIndex) {
          duration.packs.push({
            count, amount, expire
          })
        }
        
        return duration
      })
    ])
  }

  const removePack = (durationIndex, index) => {
    setDurations([
      ...durations.map((duration, di) => {
        if (di === durationIndex) {
          duration.packs = duration.packs.filter((_p, i) => i !== index)
        }
        
        return duration
      })
    ])
  }

  const renderPack = (pack, durationIndex, index) => {
    return (
      <Col sm={12} key={index} className={ index !== 0 ? 'mt-1' : '' }>
        <div className='bg-light-secondary position-relative rounded p-2'>
          <UncontrolledDropdown className='btn-pinned'>
            <DropdownToggle tag='span' className='cursor-pointer'>
              <MoreVertical size={18} />
            </DropdownToggle>
            <DropdownMenu>
              {/* <DropdownItem className='d-flex align-items-center'>
                <Edit2 size={14} className='me-50' />
                <span>Редагувати</span>
              </DropdownItem> */}
              <DropdownItem className='d-flex align-items-center' onClick={() => removePack(durationIndex, index)}>
                <Trash2 size={14} className='me-50' />
                <span>Видалити</span>
              </DropdownItem>
            </DropdownMenu>
          </UncontrolledDropdown>
          <Row>
            <Col sm={4}>
              <h6 className='d-flex align-items-center fw-bolder'>
                <span className='me-50'>Кількість</span>
              </h6>
              <span>{pack.count} уроків</span>
            </Col>
            <Col sm={4}>
              <h6 className='d-flex align-items-center fw-bolder'>
                <span className='me-50'>Вартість</span>
              </h6>
              <span>{pack.amount} UAH</span>
            </Col>
            <Col sm={4}>
              <h6 className='d-flex align-items-center fw-bolder'>
                <span className='me-50'>Термін дії</span>
              </h6>
              <span>{pack.expire} місяці</span>
            </Col>
          </Row>
        </div>
      </Col>
    )
  }

  const renderDuration = (duration, index) => {
    return (
      <tr key={index}>
        <td>
          <b>{duration.duration} хвилин</b>
          {/* <Edit2 size={14} className='me-50 ms-1' /> */}
          <Trash2 size={14} className='ms-1 me-50' onClick={() => removeDuration(index) }/>
        </td>
        <td style={{ minWidth: '70%', width: '70%'}}>
          <Row>
            {duration.packs.map((pack, i) => renderPack(pack, index, i))}
          </Row>
          <Row className='mt-1'>
            <Button 
              className='me-1' 
              color='primary' 
              outline 
              onClick={() => {
                setSelectedDuration(index)
                setCreateLessonsPackModalOpen(true)
              }}
            >
              Додати пакет
            </Button>
          </Row>
        </td>
      </tr>
    )
  }

  return (
    <Fragment>
      <Modal isOpen={show} toggle={() => { 
        setDurations([])
        setSelectedDuration(null)
        reset({})
        props.closeCreateModal()
      }} className='modal-dialog-centered modal-lg'>
        <ModalHeader className='bg-transparent' toggle={() => { 
        setDurations([])
        setSelectedDuration(null)
        reset({})
        props.closeCreateModal()
      }}></ModalHeader>
        <ModalBody className='px-sm-5 mx-50 pb-5'>
          <div className='text-center mb-2'>
            <h1 className='mb-1'>Створення нового тарифу</h1>
          </div>
          <Row tag='form' className='gy-1 pt-75' onSubmit={handleSubmit(onSubmit)}>
            <Col xs={12}>
              <Label className='form-label' for='username'>
                Назва тарифу
              </Label>
              <Controller
                name='name'
                control={control}
                render={({ field }) => (
                  <Input {...field} id='name' placeholder='Введіть назву тарифу' invalid={errors.name && true} />
                )}
              />
              {errors.name && <FormFeedback>Поле заповнено невірно</FormFeedback>}
            </Col>
            
            <Col xs={12}>
              <Label className='form-label' for='language'>
                Опис тарифу:
              </Label>
              <Controller
                name='description'
                control={control}
                render={({ field }) => (
                  <Input {...field} type='textarea' id='description' rows='5' placeholder='Введіть опис тарифу' invalid={errors.description && true} />
                )}
              />
            </Col>

            <hr />

            <Col xs={12}>
              <Table responsive>
                <thead>
                  <tr>
                    <th>Трив. уроку</th>
                    <th>Пакети уроків</th>
                  </tr>
                </thead>
                <tbody>
                  {durations.map((duration, i) => renderDuration(duration, i))}
                </tbody>
              </Table>

              <Button className='me-1' color='primary' outline onClick={() => setCreateDurationModalOpen(true)}>
                Додати тривалість уроку
              </Button>
            </Col>
            
            <Col xs={12} className='text-center mt-4 pt-50'>
              <Button type='submit' className='me-1' color='primary'>
                Створити
              </Button>
              <Button type='reset' color='secondary' outline onClick={() => { 
                  setDurations([])
                  setSelectedDuration(null)
                  reset({})
                  props.closeCreateModal()
                }}>
                Відмінити
              </Button>
            </Col>
          </Row>
        </ModalBody>
      </Modal>

      <CreateLessonDurationModal 
        show={isCreateDurationModalOpened}
        closeModal={() => {
          setCreateDurationModalOpen(false)
        }}
        addDuration={addDuration}
        durations={durations}
        settings={settings}
      />

      <CreateLessonsPackModal
        show={isCreateLessonsPackModalOpened}
        closeModal={() => {
          setCreateLessonsPackModalOpen(false)
          setSelectedDuration(null)
        }}
        selectedDuration={selectedDuration}
        addPack={addPack}
      />
    </Fragment>
  )
}

export default CreateSchoolsPlansModal
