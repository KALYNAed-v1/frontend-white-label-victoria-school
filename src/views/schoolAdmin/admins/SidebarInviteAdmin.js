// ** Custom Components
import Sidebar from '@components/sidebar'
import { useForm, Controller } from 'react-hook-form'

// ** Reactstrap Imports
import { Button, Label, Form, Input, Col, ListGroup, ListGroupItem } from 'reactstrap'

import useApi from '@src/api'
import toast from 'react-hot-toast'
import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

const defaultValues = {
  email: ''
}

const checkIsValid = data => {
  return Object.values(data).every(field => (typeof field === 'object' ? field !== null : field.length > 0))
}

const SidebarInviteAdmin = ({ open, toggleSidebar }) => {
  const store = useSelector(state => state.schoolAdminAdmins)
  const [userPermissions, setUserPermissions] = useState([])
  const permissions = store.allPermissions

  useEffect(() => {
    if (store.allPermissions) {
      setUserPermissions(store.allPermissions.map((ap) => ({ key: ap.key, value: false })))
    }
  }, [store.allPermissions])


  const {
    control,
    setValue,
    setError,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({ defaultValues })

  // ** Function to handle form submit
  const onSubmit = data => {
    //setData(data)
    if (checkIsValid(data)) {
      useApi.schoolAdminInviteAdmin({
        email: data.email,
        permissions: userPermissions
      }).then(() => {
        reset()
        toggleSidebar()

        toast.success('Запрошення успішно відправлено', {
          duration: 5000
        })
      }).catch((err) => {
        toast.error(err.response.data.message || err, {
          duration: 5000
        })
      })
    } else {
      for (const key in data) {
        if (data[key] === null) {
          setError('country', {
            type: 'manual'
          })
        }
        if (data[key] !== null && data[key].length === 0) {
          setError(key, {
            type: 'manual'
          })
        }
      }
    }
  }

  const handleSidebarClosed = () => {
    for (const key in defaultValues) {
      setValue(key, '')
    }
    
  }

  return (
    <Sidebar
      size='lg'
      open={open}
      title='Запросити адміністратора'
      headerClassName='mb-1'
      contentClassName='pt-0'
      toggleSidebar={toggleSidebar}
      onClosed={handleSidebarClosed}
    >
      <Form onSubmit={handleSubmit(onSubmit)}>
        <div className='mb-1'>
          <Label className='form-label' for='userEmail'>
            Email <span className='text-danger'>*</span>
          </Label>
          <Controller
            name='email'
            control={control}
            render={({ field }) => (
              <Input
                type='email'
                id='userEmail'
                placeholder='john.doe@example.com'
                invalid={errors.email && true}
                {...field}
              />
            )}
          />
        </div>

        {permissions && permissions.length > 0 && (
          <Col xs={12}>
            <Label className='form-label' for='balance'>
              Права доступу
            </Label>
            <ListGroup flush>
              {permissions.map((permission) => (
                <ListGroupItem className='d-flex'>
                  <div className='form-check form-switch'>
                  <Input
                    type='switch' 
                    defaultChecked={false}
                    id={`switch-permission=${permission.key}`}
                    name={`permissions[${permission.key}]`}
                    checked={userPermissions.find(up => up.key === permission.key)?.value}
                    onChange={(e) => {
                      setUserPermissions([
                        ...userPermissions.map((up) => {
                          if (up.key === permission.key) {
                            return {
                              key: permission.key,
                              value: e.target.checked
                            }
                          }

                          return up
                        })
                      ])
                    }}
                  />
                    <Label for={`switch-permission=${permission.key}`} className='form-check-label'>
                      {permission.name.uk}
                    </Label>
                  </div>
                  </ListGroupItem>
              ))}
            </ListGroup>
          </Col>
        )}

        <Button type='submit' className='me-1 mt-1' color='primary'>
          Запросити
        </Button>
        <Button type='reset' className='mt-1' color='secondary' outline onClick={toggleSidebar}>
          Відміна
        </Button>
      </Form>
    </Sidebar>
  )
}

export default SidebarInviteAdmin
