import { Fragment, useState } from "react"


import { Button, Col, Label, Modal, ModalBody, ModalHeader, Row } from "reactstrap"

import AsyncSelect from 'react-select/async'
import { components } from 'react-select'
import Avatar from '@components/avatar'
import { selectThemeColors } from '@utils'
import useApi from '@src/api'

const AttachUserToGroupModal = ({ groupId, show, closeModal, reloadTable }) => {
  const [selectedUser, setSelectedUser] = useState(null)

  const loadUsers = (q) => {
    return useApi
      .schoolAdminLessonsGroupsStudentsToAttach(groupId, { q })
      .then(res => {
        return res.data.data.map((user) => {
          user.value = user.id
          user.label = `${ user.firstName } ${ user.lastName }`
          return user;
        })
      })
      .catch(err => {
        console.log(err)
      })
  }

  const onSubmit = () => {
    useApi
      .schoolAdminLessonsGroupsStudentsAttach(groupId, selectedUser)
      .then(res => {
        if (res.data.success) {
          setSelectedUser(null)
          closeModal()
          reloadTable()
        }
      })
      .catch(err => {
        console.log(err)
      })
  }

  const UserComponent = ({ data, ...props }) => {
    return (
      <components.Option {...props}>
        <div className='d-flex flex-wrap align-items-center'>
          { data.avatar ? 
            (<Avatar className='my-0 me-1' size='sm' img={data.avatar.originalUrl} />) :
            (<Avatar className='my-0 me-1' size='sm' initials content={`${data.firstName} ${data.lastName}`} />)
          }
          <div>{`${data.firstName} ${data.lastName}`}</div>
        </div>
      </components.Option>
    )
  }

  return (
    <Fragment>
      <Modal isOpen={show} toggle={closeModal} className='modal-dialog-centered modal-lg'>
        <ModalHeader className='bg-transparent' toggle={closeModal}></ModalHeader>
        <ModalBody className='px-sm-5 mx-50 pb-5'>
          <div className='text-center mb-2'>
            <h1 className='mb-1'>Додавання студента до групи</h1>
          </div>
          
          <Row tag='form' className='gy-1 pt-75'>
            <Col xs={12}>
              <Label className='form-label' for='username'>
                Оберіть студента
              </Label>
              <AsyncSelect
                defaultOptions
                isClearable={false}
                name='db-react-select'
                className='react-select'
                classNamePrefix='select'
                onChange={(v) => { setSelectedUser(v.id) }}
                theme={selectThemeColors}
                loadOptions={(q) => loadUsers(q)}
                components={{
                  Option: UserComponent
                }}
              />
            </Col>
            
            <Col xs={12} className='text-center mt-2 pt-50'>
              <Button className='me-1' color='primary' onClick={onSubmit}>
                Додати студента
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

export default AttachUserToGroupModal
