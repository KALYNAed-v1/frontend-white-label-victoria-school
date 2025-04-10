import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { Button, Modal, ModalHeader, ModalBody, ModalFooter, Table, Input, Label, Row, Col, Form } from 'reactstrap'
import Select from 'react-select'

import { selectThemeColors } from '@utils'

import { updateWorkingSchedule } from './store'

import '@styles/react/libs/react-select/_react-select.scss'

const ScheduleSettingsModal = (props) => {
  const dispatch = useDispatch()

  const [startTime, setStartTime] = useState(
    props.settings.settings ? Object.keys(props.settings.settings.account.workSchedule)[0] : '07:00'
  )
  const [endTime, setEndTime] = useState(
    props.settings.settings ?
      Object.keys(props.settings.settings.account.workSchedule)[Object.keys(props.settings.settings.account.workSchedule).length - 1] :
      '22:00'
  )
  const [schedule, setSchedule] = useState(
    props.settings.settings ? props.settings.settings.account.workSchedule : {}
  )

  useEffect(() => {
    if (props?.settings?.settings?.account?.workSchedule) {
      setStartTime(Object.keys(props.settings.settings.account.workSchedule)[0] || '07:00')
      setEndTime(Object.keys(props.settings.settings.account.workSchedule)[Object.keys(props.settings.settings.account.workSchedule).length - 1] || '22:00')
    }
  }, [props?.settings?.settings?.account?.workSchedule])

  useEffect(() => {
    const newSchedule = {}
    const grid = generateGrid(startTime, endTime)

    console.log('Grid: ', grid)

    Object.keys(grid).map((t) => {
      newSchedule[t] = schedule[t] ? JSON.parse(JSON.stringify(schedule[t])) : grid[t]
      Object.keys(t).map((d) => {
        newSchedule[t][(parseInt(d)+1).toString()] = schedule[t] && schedule[t][(parseInt(d)+1).toString()] ? schedule[t][(parseInt(d)+1).toString()] : grid[t][((parseInt(d)+1).toString())]
      })
    })

    console.log('New: ', newSchedule)
    setSchedule(newSchedule)
  }, [startTime, endTime])


  const generateGrid = (st, et) => {
    const result = {};

    const [startHour] = st.split(':').map(Number);
    const [endHour] = et.split(':').map(Number);

    for (let hour = startHour; hour <= endHour; hour++) {
      const timeKey = hour.toString().padStart(2, '0') + ':00';
      result[timeKey] = {};

      for (let day = 1; day <= 7; day++) {
        result[timeKey][day] = false;
      }
    }

    return result;
  };

  console.log(schedule)

  const onSubmit = () => {
    dispatch(updateWorkingSchedule(schedule))
    props.toggleModal()
  }

  const onChange = (time, day, value) => {
    const newSchedule = JSON.parse(JSON.stringify(schedule))
    newSchedule[time][day] = value
    setSchedule(newSchedule)
  }

  return (
    <Modal
      isOpen={props.isOpened}
      toggle={() => props.toggleModal()}
      className='modal-dialog-centered modal-lg'
    >
      <ModalHeader toggle={() => props.toggleModal()}>

      </ModalHeader>
      <ModalBody>
        <Row className='mb-1'>
          <Label sm='8' for='name'>
            <h5>Налаштуйте робочий графік</h5>
          </Label>
        </Row>


        <Form>

            <Col sm='12' className='mb-1'>
              <Row>
              <Col sm={6}>
                <Label className='form-label' for='startTime'>
                  Час початку
                </Label>
                <Select
                  id={'startTime'}
                  theme={selectThemeColors}
                  className='react-select'
                  classNamePrefix='select'
                  value={{
                    value: startTime,
                    label: startTime
                  }}
                  options={
                    Object
                      .keys(generateGrid('00:00', endTime))
                      .filter(t => Number(t.split(':')[0]) < Number(endTime.split(':')[0]))
                      .map(t => ({ value: t, label: t}))
                  }
                  onChange={(e) => {
                    setStartTime(e.value)
                  }}
                  isClearable={false}
                  isSearchable={false}
                />
              </Col>
                <Col sm={6}>
                  <Label className='form-label' for='endTime'>
                    Час закінчення
                  </Label>
                  <Select
                    id={'endTime'}
                    theme={selectThemeColors}
                    className='react-select'
                    classNamePrefix='select'
                    value={{
                      value: endTime,
                      label: endTime
                    }}
                    options={
                      Object
                      .keys(generateGrid(startTime, '23:00'))
                      .filter(t => Number(t.split(':')[0]) > Number(startTime.split(':')[0]))
                      .map(t => ({ value: t, label: t}))
                    }
                    onChange={(e) => {
                      setEndTime(e.value)
                    }}
                    isClearable={false}
                    isSearchable={false}
                  />
                </Col>
              </Row>
            </Col>


        </Form>


        <Table responsive>
          <thead>
            <tr>
              <th></th>
              <th>Пн</th>
              <th>Вт</th>
              <th>Ср</th>
              <th>Чт</th>
              <th>Пт</th>
              <th>Сб</th>
              <th>Нд</th>
            </tr>
          </thead>
          <tbody>
            {
              Object.keys(schedule).map((time) => {
                return (
                  <tr>
                    <td><b>{time}</b></td>
                    {
                      Object.keys(schedule[time]).map((day) => (
                        <td>
                          <Input
                            type='checkbox'
                            checked={schedule[time] && schedule[time][day] ? schedule[time][day] : false}
                            onChange={(e) => {
                              onChange(time, day, e.target.checked)
                            }}
                          />
                        </td>
                      ))
                    }
                  </tr>
                )
              })
            }
          </tbody>
        </Table>
      </ModalBody>
      <ModalFooter>
        <Button color='primary' onClick={onSubmit} outline>
          Підтвердити
        </Button>
      </ModalFooter>
    </Modal>
  )
}

export default ScheduleSettingsModal
