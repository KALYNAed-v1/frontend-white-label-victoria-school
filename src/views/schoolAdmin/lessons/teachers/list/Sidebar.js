// ** Custom Components
import Sidebar from '@components/sidebar'

import { useForm, Controller } from 'react-hook-form'

// ** Reactstrap Imports
import { Button, Label, Form, Input } from 'reactstrap'

// ** Store & Actions
import { getLessonsTeachers } from '../store'
import { useDispatch, useSelector } from 'react-redux'

import useApi from '@src/api'
import toast from 'react-hot-toast'

const defaultValues = {
  email: '',
  lastName: '',
  firstName: '',
  password: ''
}

const checkIsValid = data => {
  return Object.values(data).every(field => (typeof field === 'object' ? field !== null : field.length > 0))
}

const SidebarCreateAdmin = ({ open, toggleSidebar }) => {

  // ** Store Vars
  const dispatch = useDispatch()
  const store = useSelector(state => state.schoolAdminTeachers)

  // ** Vars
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
    if (checkIsValid(data)) {
      useApi
        .schoolAdminCreateTeacher({
          email: data.email,
          firstName: data.firstName,
          lastName: data.lastName,
          password: data.password
        })
        .then(() => {
          reset()
          toggleSidebar()
          dispatch(getLessonsTeachers())

          toast.success('Користувача успішно створено', {
            duration: 5000
          })
        })
        .catch((err) => {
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
      title='Створення вчителя'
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
        <div className='mb-1'>
          <Label className='form-label' for='firstName'>
            Ім'я <span className='text-danger'>*</span>
          </Label>
          <Controller
            name='firstName'
            control={control}
            render={({ field }) => (
              <Input id='firstName' placeholder='John' invalid={errors.firstName && true} {...field} />
            )}
          />
        </div>
        <div className='mb-1'>
          <Label className='form-label' for='lastName'>
            Прізвище <span className='text-danger'>*</span>
          </Label>
          <Controller
            name='lastName'
            control={control}
            render={({ field }) => (
              <Input id='lastName' placeholder='Doe' invalid={errors.lastName && true} {...field} />
            )}
          />
        </div>
        <div className='mb-1'>
          <Label className='form-label' for='password'>
            Пароль <span className='text-danger'>*</span>
          </Label>
          <Controller
            name='password'
            control={control}
            render={({ field }) => (
              <Input id='password' placeholder='' invalid={errors.password && true} {...field} />
            )}
          />
        </div>
        
        <Button type='submit' className='me-1' color='primary'>
          Створити
        </Button>
        <Button type='reset' color='secondary' outline onClick={toggleSidebar}>
          Відміна
        </Button>
      </Form>
    </Sidebar>
  )
}

export default SidebarCreateAdmin
