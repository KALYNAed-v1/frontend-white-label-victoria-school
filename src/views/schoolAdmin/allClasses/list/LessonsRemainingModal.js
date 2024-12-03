import { Modal, ModalBody, ModalHeader, Table } from "reactstrap"

const LessonsRemainingModal = ({ isOpened, closeModal, lessons }) => {
  return isOpened ? (
    <Modal scrollable isOpen={isOpened} toggle={closeModal}>
      <ModalHeader toggle={closeModal}>Залишок уроків</ModalHeader>
      <ModalBody>
        <Table responsive>
          <thead>
            <tr>
              <th>Студент</th>
              <th>Залишок уроків</th>
            </tr>
          </thead>
          <tbody>
            {
              lessons.map((lesson) => (
                <tr>
                  <td>{lesson.user.firstName} {lesson.user.lastName}</td>
                  <td>{lesson.lessonsCount}</td>
                </tr>
              ))
            }
          </tbody>
        </Table>
      </ModalBody>
    </Modal>
  ) : null
}

export default LessonsRemainingModal
