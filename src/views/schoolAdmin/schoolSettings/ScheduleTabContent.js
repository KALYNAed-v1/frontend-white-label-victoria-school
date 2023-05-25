// ** React Imports
import { Fragment, useState } from 'react'

// ** Reactstrap Imports
import { Row, Col, Card, Form, Button, CardBody, CardTitle, CardHeader, FormFeedback, Label, Input } from 'reactstrap'

// ** Third Party Components
//import * as yup from 'yup'
import { useForm } from 'react-hook-form'
//import { yupResolver } from '@hookform/resolvers/yup'

// ** Custom Components

import toast from 'react-hot-toast'
import Select from 'react-select' // eslint-disable-line

import useApi from '@src/api'
import { selectThemeColors } from '@utils'

import ScheduleSettingsModal from './ScheduleSettingsModal'


// const showErrors = (field, valueLen, min) => {
//   if (valueLen === 0) {
//     return `${field} field is required`
//   } else if (valueLen > 0 && valueLen < min) {
//     return `${field} must be at least ${min} characters`
//   } else {
//     return ''
//   }
// }

const defaultValues = {
  newPassword: '',
  currentPassword: '',
  newPasswordConfirm: ''
}

const colorOptions = [
  { value: '30', label: '30 хв', color: '#00B8D9', isFixed: true },
  { value: '45', label: '45 хв', color: '#0052CC', isFixed: true },
  { value: '60', label: '60 хв', color: '#0052CC', isFixed: true },
  { value: '90', label: '90 хв', color: '#0052CC', isFixed: true }
]

const ScheduleTabContent = () => {
  // ** Hooks
  const { handleSubmit } = useForm({ defaultValues })

  const [isModalOpened, setModalOpened] = useState(false)

  const onSubmit = newData => {
    if (Object.values(newData).every(field => field.length > 0)) {
      useApi
        .studentSettingsSetPassword(newData.currentPassword, newData.newPassword, newData.newPasswordConfirm)
        .then(() => {
          // dispatch(handleLogin({
          //   user: res.data.data.user
          // }))
          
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
      for (const key in data) {
        if (data[key].length === 0) {
          setError(key, {
            type: 'manual'
          })
        }
      }
    }
  }

  return (
    <Fragment>
      <Card>
        <CardHeader className='border-bottom'>
          <CardTitle tag='h4'>Налаштування графіка роботи</CardTitle>
        </CardHeader>
        <CardBody className='pt-1'>
          <Form onSubmit={handleSubmit(onSubmit)}>
            <Row className='mb-1'>
              <Label sm='3' for='name'>
                Графік роботи
              </Label>
              <Col sm='9'>
                <Button className='me-1' color='primary' onClick={() => setModalOpened(true)}>
                  Змінити графік
                </Button>
              </Col>
            </Row>

            <hr />

            <Row className='mb-1'>
              <Label sm='3' for='name'>
                Тривалість занять
              </Label>
              <Col sm='9'>
                <Row>
                  <div style={{ width: '64px'}}>
                    <Row><Input style={{ width: '75px'}} type='number' name='duration' /></Row>
                  </div>
                  <div style={{ width: '50px', marginTop: '10px'}}>
                   {'   '} хв.
                  </div>
                  <div style={{ width: '200px'}}>
                    <Button  color='primary' onClick={() => {}}>
                      Додати
                    </Button>
                  </div>
                </Row>

                <Row style={{ marginTop: '15px', marginLeft: '-30px'}}>
                  <Select
                    components={{ DropdownIndicator:() => null, IndicatorSeparator:() => null }}
                    isClearable={false}
                    theme={selectThemeColors}
                    defaultValue={[colorOptions[2], colorOptions[3]]}
                    isMulti
                    name='colors'
                    options={colorOptions}
                    className='react-select'
                    classNamePrefix='select'
                    isDisabled={true}
                    styles={{
                      // For the select itself (not the options)
                      control: (styles, { isDisabled }) => {
                        return {
                          ...styles,
                          color: isDisabled ? 'white' : 'white'
                        }
                      },
                      // For the options
                      option: (styles, { isDisabled }) => {
                        return {
                          ...styles,
                          backgroundColor: isDisabled ? 'white' : 'blue',
                          color: 'white'
                        }
                      }
                    }}
                  />
                </Row>
              </Col>
            </Row>
          </Form>
        </CardBody>
      </Card>
      <ScheduleSettingsModal
        isOpened={isModalOpened}
        toggleModal={() => setModalOpened(!isModalOpened)}
      />
    </Fragment>
  )
}

export default ScheduleTabContent
