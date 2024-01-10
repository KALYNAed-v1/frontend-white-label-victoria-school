import moment from 'moment'
// ** React Imports
import { Fragment, createRef, useEffect, useState } from 'react'

// ** Reactstrap Imports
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

// ** Third Party Components
import Select, { components } from 'react-select'
import AsyncSelect from 'react-select/async'

import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import Flatpickr from 'react-flatpickr'
import { useDispatch, useSelector } from 'react-redux'

// ** Utils
import { selectThemeColors } from '@utils'
import { updateMarathons } from './store'

import useApi from '@src/api'

// ** Styles
import '@styles/react/libs/react-select/_react-select.scss'
import '@styles/react/libs/flatpickr/flatpickr.scss'

const startTypeOptions = [
  { value: 1, label: 'Автоматично', color: 'primary' }, 
  { value: 0, label: 'Вручну', color: 'primary' }
]

const UpdateModal = ({ store, closeModal, show }) => {
  const dispatch = useDispatch()

  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [membersLimit, setMembersLimit] = useState(100)
  const [platformPlanId, setPlatformPlanId] = useState(null)
  const [price, setPrice] = useState(100)
  const [startBuyAt, setStartBuyAt] = useState(moment().toISOString())
  const [endBuyAt, setEndBuyAt] = useState(moment().add(30, 'days').toISOString())
  const [startType, setStartType] = useState(1)
  const [startAt, setStartAt] = useState(moment().toISOString())
  const [endAt, setEndAt] = useState(moment().add(30, 'days').toISOString())

  useEffect(() => {
    if (store.data.id) {
      setName(store.data.name)
      setDescription(store.data.description)
      setMembersLimit(store.data.membersLimit)
      setPlatformPlanId(store.data.platformPlanId)
      setPrice(store.data.price)
      setStartBuyAt(moment(store.data.startBuyAt).toISOString())
      setEndBuyAt(moment(store.data.endBuyAt).toISOString())
      setStartType(store.data.startType)
      setStartAt(moment(store.data.startAt).toISOString())
      setEndAt(moment(store.data.endAt).toISOString())
    } else {
      setName('')
      setDescription('')
      setMembersLimit(100)
      setPlatformPlanId(null)
      setPrice(100)
      setStartBuyAt(moment().toISOString())
      setEndBuyAt(moment().add(30, 'days').toISOString())
      setStartType(1)
      setStartAt(moment().toISOString())
      setEndAt(moment().add(30, 'days').toISOString())
    }
  }, [store.data?.id])

  const onSubmit = () => {
    const data = {
      platformPlanId,
      name,
      description,
      membersLimit,
      price,
      startBuyAt,
      endBuyAt,
      startType,
      endAt,
      marathonId: store.data.id,
      callback: () => {
        setName('')
        setDescription('')
        setMembersLimit(100)
        setPlatformPlanId(null)
        setPrice(100)
        setStartBuyAt(moment().toISOString())
        setEndBuyAt(moment().add(30, 'days').toISOString())
        setStartType(1)
        setStartAt(moment().toISOString())
        setEndAt(moment().add(30, 'days').toISOString())
        closeModal()
      }
    }

    dispatch(updateMarathons(data))
  }

  const loadPlatformPlans = (q) => {
    return useApi
      .schoolAdminMarathonsPlans({ q })
      .then(res => {
        return res.data.data.map((item) => {
          item.value = item.id
          item.label = `(${item.price} UAH/міс. за 1 місце) ${ item.name }`
          
          return item;
        })
      })
      .catch(err => {
        console.log(err)
      })
  }

  const OptionComponent = ({ data, ...props }) => {
    return (
      <components.Option {...props}>
        <span className={`bullet bullet-${data.color} bullet-sm me-50`}></span>
        {data.label}
      </components.Option>
    )
  }

  return (
    <Fragment>
      <Modal isOpen={show} toggle={closeModal} className='modal-dialog-centered modal-lg'>
        <ModalHeader className='bg-transparent' toggle={closeModal}></ModalHeader>
        <ModalBody className='px-sm-5 mx-50 pb-5'>
          <div className='text-center mb-2'>
            <h1 className='mb-1'>Редагування марафону</h1>
          </div>
          
          <Row className='gy-1 pt-75'>
            <Col xs={12}>
              <Label className='form-label' for='username'>
                Назва
              </Label>
              <Input 
                id='name' 
                placeholder='Введіть назву марафону' 
                type="text"
                value={name}
                onChange={(e) => { setName(e.target.value) }}
              />
            </Col>
            
            <Col xs={12}>
              <Label className='form-label' for='language'>
                Опис марафону:
              </Label>
              <Input 
                type='textarea' 
                id='description' 
                rows='5' 
                placeholder='Введіть опис марафону'
                value={description}
                onChange={(e) => { setDescription(e.target.value) }}
              />
            </Col>
            <Col xs={12}>
              <Row>
                <Col xs={4}>
                  <Label className='form-label' for='username'>
                    Кількість місць
                  </Label>
                  <Input 
                    id='name' 
                    placeholder=''
                    type="number"
                    value={membersLimit}
                    onChange={(e) => { setMembersLimit(e.target.value) }}
                  />
                </Col>
                <Col xs={8}>
                  <Label className='form-label' for='price'>
                    Тарифний план
                  </Label>
                  <AsyncSelect
                    defaultOptions
                    isClearable={false}
                    name='db-react-select'
                    className='react-select'
                    classNamePrefix='select'
                    defaultValue={platformPlanId}
                    onChange={(v) => {
                      setPlatformPlanId(v.id)
                    }}
                    theme={selectThemeColors}
                    loadOptions={(q) => loadPlatformPlans(q)}
                    components={{
                      Option: OptionComponent
                    }}
                  />
                </Col>
              </Row>
            </Col>
            <Col xs={12}>
               <Row>
                <Col xs={4}>
                  <Label className='form-label' for='price'>
                    Ціна
                  </Label>
                  <Input 
                    id='price' 
                    placeholder='Введіть ціну' 
                    type="number"
                    value={price}
                    onChange={(e) => { setPrice(e.target.value) }}
                  />
                </Col>
                <Col xs={4}>
                  <Label className='form-label' for='username'>
                    Дата початку продажів
                  </Label>
                  <Flatpickr
                    required
                    id='startDate'
                    name='startDate'
                    className='form-control'
                    onChange={date => setStartBuyAt(date[0])}
                    value={startBuyAt}
                    options={{
                      enableTime: true,
                      dateFormat: 'Y-m-d H:i',
                      time_24hr: true
                    }}
                  />
                </Col>
                <Col xs={4}>
                  <Label className='form-label' for='username'>
                    Дата закінчення продажів
                  </Label>
                  <Flatpickr
                    required
                    id='startDate'
                    name='startDate'
                    className='form-control'
                    onChange={date => setEndBuyAt(date[0])}
                    value={endBuyAt}
                    options={{
                      enableTime: true,
                      dateFormat: 'Y-m-d H:i',
                      time_24hr: true
                    }}
                  />
                </Col>
               </Row>
            </Col>
            <Col xs={12}>
               <Row>
               <Col xs={4}>
                <Label className='form-label' for='price'>
                  Тип запуску
                </Label>
                <Select
                  id='label'
                  value={startTypeOptions.find(x => parseInt(x.value) === parseInt(startType))}
                  options={startTypeOptions}
                  theme={selectThemeColors}
                  className='react-select'
                  classNamePrefix='select'
                  isClearable={false}
                  isSearchable={false}
                  onChange={data => setStartType(data.value)}
                  components={{
                    Option: OptionComponent
                  }}
                />
              </Col>
              <Col xs={4}>
                <Label className='form-label' for='startAt'>
                  Дата початку марафону
                </Label>
                <Flatpickr
                  required
                  id='startDate'
                  name='startDate'
                  className='form-control'
                  onChange={date => setStartAt(date[0])}
                  value={startAt}
                  options={{
                    enableTime: true,
                    dateFormat: 'Y-m-d H:i',
                    time_24hr: true
                  }}
                />
              </Col>
              <Col xs={4}>
                <Label className='form-label' for='username'>
                  Дата закінчення марафону
                </Label>
                <Flatpickr
                  required
                  id='startDate'
                  name='startDate'
                  className='form-control'
                  onChange={date => setEndAt(date[0])}
                  value={endAt}
                  options={{
                    enableTime: true,
                    dateFormat: 'Y-m-d H:i',
                    time_24hr: true
                  }}
                />
              </Col>
               </Row>
            </Col>
            <Col xs={12} className='text-center mt-2 pt-50'>
              <Button className='me-1' color='primary' onClick={onSubmit}>
                Редагувати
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

export default UpdateModal
