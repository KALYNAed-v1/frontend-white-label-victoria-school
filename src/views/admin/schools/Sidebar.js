// ** Custom Components
import Sidebar from '@components/sidebar'

import { useForm, Controller } from 'react-hook-form'

// ** Reactstrap Imports
import { Button, Label, Form, Input } from 'reactstrap'

// ** Store & Actions
import { getData } from './store'
import { useDispatch, useSelector } from 'react-redux'

import useApi from '@src/api'
import toast from 'react-hot-toast'

const defaultValues = {
  name: '',
  key: '',
  email: '',
  balance: ''
}

const checkIsValid = data => {
  return Object.values(data).every(field => (typeof field === 'object' ? field !== null : field.length > 0))
}

const SidebarCreateAdmin = ({ open, toggleSidebar }) => {

  // ** Store Vars
  const dispatch = useDispatch()
  const store = useSelector(state => state.adminAdmins)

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
        .adminCreateSchool({
          email: data.email,
          name: data.name,
          key: data.key,
          balance: data.balance
        })
        .then(() => {
          reset()
          toggleSidebar()
          dispatch(getData(store.params))

          toast.success('Школу успішно створено', {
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
      title='Створення школи'
      headerClassName='mb-1'
      contentClassName='pt-0'
      toggleSidebar={toggleSidebar}
      onClosed={handleSidebarClosed}
    >
      <Form onSubmit={handleSubmit(onSubmit)}>
        <div className='mb-1'>
          <Label className='form-label' for='name'>
            Назва <span className='text-danger'>*</span>
          </Label>
          <Controller
            name='name'
            control={control}
            render={({ field }) => (
              <Input id='name' placeholder='John' invalid={errors.name && true} {...field} />
            )}
          />
        </div>
        <div className='mb-1'>
          <Label className='form-label' for='key'>
            Псевдонім <span className='text-danger'>*</span>
          </Label>
          <Controller
            name='key'
            control={control}
            render={({ field }) => (
              <Input id='key' placeholder='John' invalid={errors.key && true} {...field} />
            )}
          />
        </div>
        <div className='mb-1'>
          <Label className='form-label' for='balance'>
            Баланс <span className='text-danger'>*</span>
          </Label>
          <Controller
            name='balance'
            control={control}
            type='number'
            render={({ field }) => (
              <Input id='balance' placeholder='0.00' invalid={errors.balance && true} {...field} />
            )}
          />
        </div>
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
