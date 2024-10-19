// ** React Imports
import { useEffect, useState } from 'react'
import { Link, Navigate, useParams, useNavigate } from 'react-router-dom'

// ** Custom Hooks
import { useSkin } from '@hooks/useSkin'
import useApi from '@src/api'

// ** Third Party Components
import toast from 'react-hot-toast'
// import { useDispatch } from 'react-redux'
import { useForm, Controller } from 'react-hook-form'
import { X } from 'react-feather'

import Spinner from '@src/@core/components/spinner/Fallback-spinner'

// ** Actions

// ** Context
// import { AbilityContext } from '@src/utility/context/Can'

// ** Custom Components
//import Avatar from '@components/avatar'

// ** Utils
//import { getHomeRouteForLoggedInUser } from '@utils'

// ** Reactstrap Imports
import { Row, Col, Form, Input, Label, Button, CardText, CardTitle } from 'reactstrap'

// ** Styles
import '@styles/react/pages/page-authentication.scss'

import { handleLogin } from '@store/auth'
import { useDispatch } from 'react-redux'

const defaultValues = {
  firstName: '',
  lastName: '',
  password: '',
  passwordConfirm: ''
}

const ToastErrorContent = ({ t, error }) => {
  return (
    <div className='d-flex'>
      <div className='d-flex flex-column'>
        <div className='d-flex justify-content-between'>
          <h6>Сталась помилка</h6>
          <X size={12} className='cursor-pointer' onClick={() => toast.dismiss(t.id)} />
        </div>
        <span>{error}</span>
      </div>
    </div>
  )
}

const InviteFinish = () => {
  const { skin } = useSkin()
  const { inviteId, inviteCode } = useParams()
  const [paramsStatus, setParamsStatus] = useState('checking')

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const {
    control,
    setError,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({ defaultValues })

  useEffect(() => {
    if (paramsStatus === 'checking') {
      useApi
        .authInviteCheck(inviteId, inviteCode)
        .then(() => {
          setParamsStatus('valid')
        })
        .catch(() => {
          setParamsStatus('notValid')
        })
    }

    if (paramsStatus === 'notValid') {
      toast.error('Виникла помилка. Спробуйте ще раз.', {
        duration: 5000
      })
    }
  }, [paramsStatus])

  if (paramsStatus === 'checking') {
    return (<Spinner />)
  }

  if (paramsStatus === 'notValid') {
    return (<Navigate replace to="/auth/login" />)
  }

  const illustration = skin === 'dark' ? 'login-v2-dark.svg' : 'login-v2.svg',
    source = require(`@src/assets/images/pages/${illustration}`).default,
    kalyna = require(`@src/assets/images/backgrounds/Kalyna_2x.svg`).default,
    logoPng = require(`@src/assets/images/logo/logo-1.png`).default

  const onSubmit = data => {
    if (Object.values(data).every(field => field.length > 0)) {
      useApi
        .authInviteFinish(
          inviteId,
          inviteCode,
          data.lastName,
          data.firstName,
          data.password,
          data.passwordConfirm
        )
        .then((res) => {
          reset()

          dispatch(handleLogin({
            school: res.data.data.school || null,
            user: res.data.data.user,
            token: res.data.data.token
          }))

          toast.success('Вітаємо. Ви успішно зареєструвались.', {
            duration: 5000
          })
          
          navigate('/')

          setTimeout(() => {
            window.location.href = '/'
          }, 50)

          // toast.success('Пароль успішно змінено.', {
          //   duration: 5000
          // })
          // navigate('/auth/login')
        })
        .catch(err => {
          toast.error(err.response.data.message || err, {
            duration: 5000
          })
        })
    } else {
      for (const key in data) {
        if (data[key].length === 0) {
          setError(key, {
            type: 'manual'
          })
        }
      }
    }
  }

  return (
    <div className='auth-wrapper auth-cover'>
      <Row className='auth-inner m-0'>
        <Link className='brand-logo' to='/' onClick={e => e.preventDefault()}>
        <img src={logoPng} height={32} width={32} />
          <h2 className='brand-text text-primary ms-1'>KALYNA education</h2>
        </Link>
        <Col style={{ backgroundColor: '#fff' }} className='d-none d-lg-flex align-items-center p-5' lg='8' sm='12'>
          <div className='w-100 d-lg-flex align-items-center justify-content-center'>
            <img src={kalyna} alt='Login Cover' />
          </div>
        </Col>
        <Col className='d-flex align-items-center auth-bg px-2 p-lg-5' lg='4' sm='12'>
          <Col className='px-xl-2 mx-auto' sm='8' md='6' lg='12'>
            <CardTitle tag='h2' className='fw-bold mb-1'>
              Вітаємо в KALYNA education! 👋
            </CardTitle>
            <CardText className='mb-2'>Для завершення реєстрації заповніть форму нижче</CardText>
            <Form className='auth-login-form mt-2' onSubmit={handleSubmit(onSubmit)}>
              <div className='mb-1'>
                <Label className='form-label' for='firstName'>
                  Ім'я
                </Label>
                <Controller
                  id='firstName'
                  name='firstName'
                  control={control}
                  render={({ field }) => (
                    <Input
                      autoFocus
                      type='firstName'
                      placeholder=''
                      invalid={errors.firstName && true}
                      {...field}
                    />
                  )}
                />
              </div>
              <div className='mb-1'>
                <Label className='form-label' for='lastName'>
                  Прізвище
                </Label>
                <Controller
                  id='lastName'
                  name='lastName'
                  control={control}
                  render={({ field }) => (
                    <Input
                      autoFocus
                      type='lastName'
                      placeholder=''
                      invalid={errors.lastName && true}
                      {...field}
                    />
                  )}
                />
              </div>
              <div className='mb-1'>
                <Label className='form-label' for='password'>
                  Пароль
                </Label>
                <Controller
                  id='password'
                  name='password'
                  control={control}
                  render={({ field }) => (
                    <Input
                      autoFocus
                      type='password'
                      placeholder=''
                      invalid={errors.password && true}
                      {...field}
                    />
                  )}
                />
              </div>
              <div className='mb-1'>
                <Label className='form-label' for='passwordConfirm'>
                  Повторіть пароль
                </Label>
                <Controller
                  id='passwordConfirm'
                  name='passwordConfirm'
                  control={control}
                  render={({ field }) => (
                    <Input
                      autoFocus
                      type='password'
                      placeholder=''
                      invalid={errors.passwordConfirm && true}
                      {...field}
                    />
                  )}
                />
              </div>
              <Button type='submit' color='primary' block>
                Продовжити
              </Button>
            </Form>
            <p className='text-center mt-2'>
              <span className='me-25'>Маєте обліковий запис?</span>
              <Link to='/auth/login'>
                <span>Авторизуватись</span>
              </Link>
            </p>
            
          </Col>
        </Col>
      </Row>
    </div>
  )
}

export default InviteFinish
