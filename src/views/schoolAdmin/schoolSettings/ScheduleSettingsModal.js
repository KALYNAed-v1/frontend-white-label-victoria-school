// import { useState, useRef } from 'react'
import { Button, Modal, ModalHeader, ModalBody, ModalFooter, Table, Input, Label, Row, Col } from 'reactstrap'

const ScheduleSettingsModal = (props) => {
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
          <Col sm='4'>
            <Row>
              з {' '}
              <div style={{width: '100px'}}>
                <Input type='select' name='select' id='select-custom'>
                  <option selected>07:00</option>
                  <option>08:00</option>
                  <option>09:00</option>
                  <option>10:00</option>
                  <option>11:00</option>
                  <option>12:00</option>
                  <option>13:00</option>
                  <option>14:00</option>
                  <option>15:00</option>
                  <option>16:00</option>
                  <option>17:00</option>
                  <option>18:00</option>
                  <option>19:00</option>
                  <option>20:00</option>
                  <option>21:00</option>
                  <option>22:00</option>
                </Input>
              </div>
              
              {' '} по {' '}
              <div style={{width: '100px'}}>
                <Input type='select' name='select' id='select-custom'>
                <option>07:00</option>
                  <option>08:00</option>
                  <option>09:00</option>
                  <option>10:00</option>
                  <option>11:00</option>
                  <option>12:00</option>
                  <option>13:00</option>
                  <option>14:00</option>
                  <option>15:00</option>
                  <option>16:00</option>
                  <option>17:00</option>
                  <option>18:00</option>
                  <option>19:00</option>
                  <option>20:00</option>
                  <option>21:00</option>
                  <option selected>22:00</option>
                </Input>
              </div>
            </Row>
          </Col>
        </Row>

        <hr />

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
            <tr>
              <td><b>07:00</b></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
            </tr>
            <tr>
              <td><b>08:00</b></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
            </tr>
            <tr>
              <td><b>09:00</b></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
            </tr>
            <tr>
              <td><b>10:00</b></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
            </tr>
            <tr>
              <td><b>11:00</b></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
            </tr>
            <tr>
              <td><b>12:00</b></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
            </tr>
            <tr>
              <td><b>13:00</b></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
            </tr>
            <tr>
              <td><b>14:00</b></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
            </tr>
            <tr>
              <td><b>15:00</b></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
            </tr>
            <tr>
              <td><b>16:00</b></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
            </tr>
            <tr>
              <td><b>17:00</b></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
            </tr>
            <tr>
              <td><b>18:00</b></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
            </tr>
            <tr>
              <td><b>19:00</b></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
            </tr>
            <tr>
              <td><b>20:00</b></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
            </tr>
            <tr>
              <td><b>21:00</b></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
            </tr>
            <tr>
              <td><b>22:00</b></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
              <td><Input type='checkbox' defaultChecked id='basic-cb-checked' /></td>
            </tr>
          </tbody>
        </Table>
      </ModalBody>
      <ModalFooter>
        <Button color='primary' onClick={() => props.toggleModal()} outline>
          Підтвердити
        </Button>
      </ModalFooter>
    </Modal>
  )
}

export default ScheduleSettingsModal
