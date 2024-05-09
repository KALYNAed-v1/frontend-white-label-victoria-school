// ** React Imports
import { Fragment, useState } from 'react'

// ** Reactstrap Imports
import { Row, Col, Card, Button, CardBody, CardTitle, CardHeader, Label, Input, Spinner } from 'reactstrap'

// ** Custom Components
import Select from 'react-select' // eslint-disable-line

import { selectThemeColors } from '@utils'

import ScheduleSettingsModal from './ScheduleSettingsModal'
import { useDispatch } from 'react-redux'
import { addLessonDuration, removeLessonDuration } from './store'

const ScheduleTabContent = ({ data }) => {
  // ** Hooks
  const dispatch = useDispatch()
  const [addLessonDurationFieldText, setAddLessonDurationFieldText] = useState('')

  const addLessonDurationSubmit = () => {
    if (Number.isSafeInteger(parseInt(addLessonDurationFieldText))) {
      dispatch(addLessonDuration(parseInt(addLessonDurationFieldText)))
      setAddLessonDurationFieldText(addLessonDurationFieldText)
    }
  }

  const removeLessonDurationHandle = (value) => {
    dispatch(removeLessonDuration(parseInt(value)))
  }

  const [isModalOpened, setModalOpened] = useState(false)

  console.log(data)

  return (
    <Fragment>
      <Card>
        <CardHeader className='border-bottom'>
          <CardTitle tag='h4'>Налаштування графіка роботи</CardTitle>
        </CardHeader>
        <CardBody className='pt-1'>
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
                  <Row>
                    <Input style={{ width: '75px'}} type='number' name='duration' onChange={(e) => {
                      setAddLessonDurationFieldText(e.target.value)
                    }}/>
                  </Row>
                </div>
                <div style={{ width: '50px', marginTop: '10px'}}>
                  {'   '} хв.
                </div>
                <div style={{ width: '200px'}}>
                  {
                    data.isLessonsDurationAdding ? (
                      <Button.Ripple outline color='primary' disabled>
                        <Spinner color='red' size='sm' />
                      </Button.Ripple>
                    ) : (
                      <Button className='me-1' color='primary' onClick={addLessonDurationSubmit}>
                        Додати
                      </Button>
                    )
                  }
                </div>
              </Row>

              <Row style={{ marginTop: '15px', marginLeft: '-30px'}}>
                <Select
                  components={{ DropdownIndicator:() => null, IndicatorSeparator:() => null }}
                  backspaceRemovesValue={false}
                  isClearable={false}
                  theme={selectThemeColors}
                  defaultValue={data.settings ? data.settings.account.lessonsDuration.map((ld) => ({ value: `${ld}`, label: `${ld} хв`, color: '#0052CC', isFixed: true })) : []}
                  isMulti
                  name='colors'
                  options={data.settings ? data.settings.account.lessonsDuration.map((ld) => ({ value: `${ld}`, label: `${ld} хв`, color: '#0052CC', isFixed: true })) : []}
                  className='react-select'
                  classNamePrefix='select'
                  isDisabled={false}
                  onChange={(value, action) => {
                    if (action.action === 'remove-value') {
                      removeLessonDurationHandle(action.removedValue.value)
                    }
                  }}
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
        </CardBody>
      </Card>
      <ScheduleSettingsModal
        isOpened={isModalOpened}
        settings={data}
        toggleModal={() => setModalOpened(!isModalOpened)}
      />
    </Fragment>
  )
}

export default ScheduleTabContent
