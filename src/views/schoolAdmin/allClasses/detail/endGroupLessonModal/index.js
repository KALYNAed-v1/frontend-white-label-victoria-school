import { Fragment, useEffect, useState } from "react"
import { useDispatch, } from "react-redux"
import { Button, Card, CardBody, Input, Modal, ModalBody, ModalFooter, ModalHeader } from "reactstrap"
import Avatar from '@components/avatar'

import { endGroupLesson, setEndGroupLessonModalOpened } from '../store'

const EndGroupLessonModal = ({ store }) => {
  const dispatch = useDispatch()
  const [selectedUsers, setSelectedUsers] = useState([])

  useEffect(() => {
    if (!store.isEndGroupLessonModalOpened) {
      setSelectedUsers([])
    }
  }, [store.isEndGroupLessonModalOpened])

  const checkUser = (userId) => {
    return (e) => {
      if (e.target.checked) {
        setSelectedUsers([userId].concat(selectedUsers))
      } else {
        setSelectedUsers(selectedUsers.filter(su => parseInt(su) !== parseInt(userId)))
      }
    }
  }

  return (
    <Modal
        isOpen={store.isEndGroupLessonModalOpened}
        toggle={() => dispatch(setEndGroupLessonModalOpened(false))}
        className={`modal-dialog-centered modal-sm`}
      >
        <ModalHeader toggle={() => dispatch(setEndGroupLessonModalOpened(false))}>
          Відмітьте учнів, що були присутніми
        </ModalHeader>
        <ModalBody>
          <Card className='card-employee-task'>
            <CardBody>
              {store.class.group.groupUsers.map((gu) => {

                return (
                  <div key={`${gu.user.id}`} className='employee-task d-flex justify-content-between align-items-center'>
                    <div className='d-flex'>
                      { gu.user.avatar ? 
                        (<Avatar imgClassName='rounded' className='me-75' imgHeight='42' imgWidth='42' img={gu.user.avatar.originalUrl} />) :
                        (<Avatar imgClassName='rounded' className='me-75' imgHeight='42' imgWidth='42' initials content={`${gu.user.firstName} ${gu.user.lastName}`} />)
                      }
                      
                      <div className='my-auto'>
                        <h6 className='mb-0'>{`${gu.user.firstName} ${gu.user.lastName}`}</h6>
                        <small>{gu.user.email}</small>
                      </div>
                    </div>
                    <div className='d-flex align-items-center'>
                      <div className='form-check form-check-inline'>
                        <Input type='checkbox' checked={selectedUsers.includes(gu.user.id)} onChange={checkUser(gu.user.id) } />
                      </div>
                    </div>
                  </div>
                )
              })}
            </CardBody>
          </Card>
        </ModalBody>
        <ModalFooter>
          <Button
            color='primary'
            onClick={() => dispatch(endGroupLesson({ classId: store.class.id, students: selectedUsers }))}
            outline
          >
            Завершити урок
          </Button>
        </ModalFooter>
      </Modal>
  )
}

export default EndGroupLessonModal