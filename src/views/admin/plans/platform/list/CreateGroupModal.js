// ** React Imports
import { Fragment, createRef, useState } from 'react'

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
import { selectThemeColors } from '@utils'


import useApi from '@src/api'

// ** Styles
import '@styles/react/libs/react-select/_react-select.scss'


const CreateGroupModal = (props) => {
  const show = props.show || false
  const navigate = useNavigate()


  const loadPlans = (q) => {
    return useApi
      .schoolAdminLessonsGroupsPlansToAttach({ q })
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

  const onSubmit = data => {
    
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
            <h1 className='mb-1'>Створення нового тарифу</h1>
          </div>
          
          <Row tag='form' className='gy-1 pt-75' onSubmit={handleSubmit(onSubmit)}>
            <Col xs={12}>
              <Label className='form-label' for='username'>
                Назва тарифу
              </Label>
              <Input name='name' id='name' placeholder='Введіть назву групи' invalid={errors.name && true} />
            </Col>

            <Col xs={12}>
              <Label className='form-label' for='username'>
                Оберіть тариф
              </Label>
              <AsyncSelect
                defaultOptions
                isClearable={false}
                name='db-react-select'
                className='react-select'
                classNamePrefix='select'
                onChange={(v) => {
                  setSelectedPlan(v.id) 
                  setPlansDurations(v.durations || [])
                  setValue('duration', v.durations[0].id || '')
                }}
                theme={selectThemeColors}
                loadOptions={(q) => loadPlans(q)}
                components={{
                  Option: PlanComponent
                }}
              />
            </Col>

            
            <Col xs={12} className='text-center mt-2 pt-50'>
              <Button type='submit' className='me-1' color='primary'>
                Створити
              </Button>
              <Button type='reset' color='secondary' outline onClick={props.closeCreateModal}>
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
