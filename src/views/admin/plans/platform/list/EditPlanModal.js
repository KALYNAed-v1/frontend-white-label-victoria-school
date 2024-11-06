// ** React Imports
import { Fragment, createRef, useEffect, useState } from 'react'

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
  FormFeedback
} from 'reactstrap'

// ** Third Party Components
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import AsyncSelect from 'react-select/async'
import { components } from 'react-select'
import Flatpickr from 'react-flatpickr'
import { useDispatch } from 'react-redux'
import { selectThemeColors } from '@utils'



import useApi from '@src/api'

// ** Styles
import '@styles/react/libs/react-select/_react-select.scss'
import '@styles/react/libs/flatpickr/flatpickr.scss'
import { getPlatformPlans } from '../store'


const CreateGroupModal = (props) => {
  const show = props.selectedPlan || false
  const dispatch = useDispatch()


  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState(0)
  const [isSale, setIsSale] = useState(false)
  const [isPublic, setIsPublic] = useState(false)
  const [startAt, setStartAt] = useState(null)
  const [endAt, setEndAt] = useState(null)
  const [planIdAfterExpired, setPlanIdAfterExpired] = useState(null)
  const [isCreating, setIsCreating] = useState(false)
  const [isKalynaAcademyAccess, setIsKalynaAcademyAccess] = useState(false)
  const [canCreateOwnCourses, setCanCreateOwnCourses] = useState(false)
  const [isWhiteLabel, setIsWhiteLabel] = useState(false)
  const [showPartners, setShowPartners] = useState(true)

  const resetForm = () => {
    setName('')
    setDescription('')
    setPrice(0)
    setIsSale(false)
    setIsPublic(false)
    setStartAt(null)
    setEndAt(null)
    setPlanIdAfterExpired(null)
    setIsKalynaAcademyAccess(false)
    setCanCreateOwnCourses(true)
    setIsWhiteLabel(false)
    setShowPartners(true)
  }

  useEffect(() => {
    if (props.selectedPlan) {
      setName(props.selectedPlan.name)
      setDescription(props.selectedPlan.description)
      setPrice(props.selectedPlan.price)
      setIsSale(props.selectedPlan.isSale)
      setIsPublic(props.selectedPlan.isPublic)
      setStartAt(props.selectedPlan.startAt)
      setEndAt(props.selectedPlan.endAt)
      setPlanIdAfterExpired(props.selectedPlan.planIdAfterExpired)
      setCanCreateOwnCourses(props.selectedPlan.canCreateOwnCourses)
      setIsKalynaAcademyAccess(props.selectedPlan.hasKalynaAcademyAccess)
      setIsWhiteLabel(props.selectedPlan.isWhiteLabel)
      setShowPartners(props.selectedPlan.showPartners)
    } else {
      resetForm()
    }
  }, [props.selectedPlan])

  const loadPlans = (q) => {
    return useApi
      .adminGetOtherPlatformPlans({ q, excludeId: props.selectedPlan.id })
      .then(res => {
        return res.data.data.map((plan) => {
          plan.value = plan.id
          plan.label = `${ plan.name }`
          return plan;
        })
      })
      .catch(err => {
        console.log(err)
      })
  }

  const onSubmit = (e) => {
    e.preventDefault()

    const data = {
      name,
      description,
      price,
      isSale,
      startAt,
      endAt,
      planIdAfterExpired,
      type: 'platform',
      isKalynaAcademyAccess,
      canCreateOwnCourses,
      isPublic,
      isWhiteLabel,
      showPartners
    }

    setIsCreating(true)

    useApi.adminUpdatePlatformPlan(props.selectedPlan.id, data)
      .then(() => {
        setIsCreating(false)
        resetForm()
        props.closeCreateModal()
        dispatch(getPlatformPlans())
        toast.success('Тариф успішно відредаговано', {
          duration: 5000
        })
      })
      .catch((err) => {
        setIsCreating(false)
        toast.error(err.response.data.message || err, {
          duration: 5000
        })
      })
  }

  const PlanComponent = ({ data, ...props }) => {
    return (
      <components.Option {...props}>
        <div className='d-flex flex-wrap align-items-center'>
          <div>{`${data.name}`}</div>
        </div>
      </components.Option>
    )
  }

  return (
    <Fragment>
      <Modal isOpen={show} toggle={props.closeCreateModal} className='modal-dialog-centered modal-lg'>
        <ModalHeader className='bg-transparent' toggle={props.closeCreateModal}></ModalHeader>
        <ModalBody className='px-sm-5 mx-50 pb-5'>
          <div className='text-center mb-2'>
            <h1 className='mb-1'>Редагуванння тарифу</h1>
          </div>
          
          <Row tag='form' className='gy-1 pt-75' onSubmit={onSubmit}>
            <Col xs={12}>
              <Label className='form-label' for='name'>
                Назва тарифу
              </Label>
              <Input
                name='name' 
                id='name' 
                type="text"
                placeholder='Введіть назву тарифу'
                value={name}
                onChange={(e) => {
                  setName(e.target.value)
                }}
              />
            </Col>

            <Col xs={12}>
              <Label className='form-label' for='description'>
                Опис тарифу
              </Label>
              <Input
                name='description' 
                id='description' 
                placeholder='Введіть опис тарифу'
                type="textarea"
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value)
                }}
              />
            </Col>

            <Col xs={12}>
              <Label className='form-label' for='price'>
                Ціна за студента
              </Label>
              <Input
                name='price' 
                id='price' 
                type="number"
                placeholder='Введіть ціну за студента'
                value={price}
                onChange={(e) => {
                  setPrice(e.target.value)
                }}
              />
            </Col>

            <Col xs={12}>
              <div className='form-check form-switch'>
                <Input
                  type='switch' 
                  id={`can-create-own-courses`}
                  name={`canCreateOwnCourses`}
                  checked={canCreateOwnCourses}
                  onChange={(e) => {
                    setCanCreateOwnCourses(e.target.checked)
                  }}
                />
                  <Label for={`can-create-own-courses`} className='form-check-label'>
                    Школа може створювати свої курси?
                  </Label>
                </div>
            </Col>

            <Col xs={12}>
              <div className='form-check form-switch'>
                <Input
                  type='switch' 
                  id={`is-kalyna-academy-access`}
                  name={`isKalynaAcademyAccess`}
                  checked={isKalynaAcademyAccess}
                  onChange={(e) => {
                    setIsKalynaAcademyAccess(e.target.checked)
                  }}
                />
                  <Label for={`is-kalyna-academy-access`} className='form-check-label'>
                    Школа має доступ до Kalyna Academy?
                  </Label>
                </div>
            </Col>

            <Col xs={12}>
              <div className='form-check form-switch'>
                <Input
                  type='switch' 
                  id={`is-white-label`}
                  name={`isWhiteLabel`}
                  checked={isWhiteLabel}
                  onChange={(e) => {
                    setIsWhiteLabel(e.target.checked)
                  }}
                />
                  <Label for={`is-white-label`} className='form-check-label'>
                    Включає White Label?
                  </Label>
                </div>
            </Col>

            <Col xs={12}>
              <div className='form-check form-switch'>
                <Input
                  type='switch' 
                  id={`show-partners`}
                  name={`showPartners`}
                  checked={showPartners}
                  onChange={(e) => {
                    setShowPartners(e.target.checked)
                  }}
                />
                  <Label for={`show-partners`} className='form-check-label'>
                    Показувати партнерів в меню?
                  </Label>
                </div>
            </Col>

            <Col xs={12}>
              <div className='form-check form-switch'>
                <Input
                  type='switch' 
                  id={`is-publlic`}
                  name={`isPublic`}
                  checked={isPublic}
                  onChange={(e) => {
                    setIsPublic(e.target.checked)
                  }}
                />
                  <Label for={`is-public`} className='form-check-label'>
                    Тариф доступний для всіх шкіл?
                  </Label>
                </div>
            </Col>

            <Col xs={12}>
              <div className='form-check form-switch'>
                <Input
                  type='switch' 
                  id={`is-sale`}
                  name={`isSale`}
                  checked={isSale}
                  onChange={(e) => {
                    setIsSale(e.target.checked)
                  }}
                />
                  <Label for={`is-sale`} className='form-check-label'>
                    Тариф акційний?
                  </Label>
                </div>
            </Col>

            {
              isSale && (
                <Fragment>
                  <Col xs={12}>
                    <Label className='form-label' for='startDate'>
                      Дата початку дії тарифу
                    </Label>
                    <Flatpickr
                      required
                      id='startDate'
                      name='startDate'
                      className='form-control'
                      onChange={date => setStartAt(date[0])}
                      value={startAt}
                      options={{
                        enableTime: false,
                        dateFormat: 'Y-m-d',
                      }}
                    />
                  </Col>
                  <Col xs={12}>
                    <Label className='form-label' for='startDate'>
                      Дата закінчення дії тарифу
                    </Label>
                    <Flatpickr
                      required
                      id='startDate'
                      name='startDate'
                      className='form-control'
                      onChange={date => setEndAt(date[0])}
                      value={endAt}
                      options={{
                        enableTime: false,
                        dateFormat: 'Y-m-d',
                      }}
                    />
                  </Col>
                  <Col xs={12}>
                    <Label className='form-label' for='username'>
                      Перевести на тариф після закінчення дії:
                    </Label>
                    <AsyncSelect
                      defaultOptions
                      isClearable={false}
                      name='db-react-select'
                      className='react-select'
                      classNamePrefix='select'
                      placeholder="Оберіть тариф"
                      onChange={(v) => {
                        setPlanIdAfterExpired(v.id) 
                      }}
                      defaultValue={
                        props.selectedPlan && props.selectedPlan.expiredPlan ? {
                          label: props.selectedPlan.expiredPlan.name,
                          value: props.selectedPlan.expiredPlan.id,
                          id: props.selectedPlan.expiredPlan.id
                        } : null
                      }
                      theme={selectThemeColors}
                      loadOptions={(q) => loadPlans(q)}
                      components={{
                        Option: PlanComponent
                      }}
                    />
                  </Col>
                </Fragment>
              )
            }
            
            <Col xs={12} className='text-center mt-2 pt-50'>
              <Button type='submit' className='me-1' color='primary' disabled={isCreating}>
                Зберегти
              </Button>
              <Button type='reset' color='secondary' outline onClick={props.closeCreateModal} disabled={isCreating}>
                Відмінити
              </Button>
            </Col>
          </Row>
        </ModalBody>
      </Modal>
    </Fragment>
  )
}

export default CreateGroupModal
