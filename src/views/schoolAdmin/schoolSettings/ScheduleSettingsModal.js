// import { useState, useRef } from 'react'
import { Fragment, useState } from 'react'
import { useDispatch } from 'react-redux'
import { Button, Modal, ModalHeader, ModalBody, ModalFooter, Table, Input, Label, Row } from 'reactstrap'
import { updateWorkingSchedule } from './store'

const ScheduleSettingsModal = (props) => {
  const dispatch = useDispatch()

  
  const [schedule, setSchedule] = useState(
    props.settings.settings ? props.settings.settings.account.workSchedule : {}
  )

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
                            defaultChecked={schedule[time][day]}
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
