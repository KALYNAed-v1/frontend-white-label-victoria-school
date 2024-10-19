// ** React Imports
// import { useContext } from 'react'
import { Link } from 'react-router-dom'

// ** Custom Hooks
import { useSkin } from '@hooks/useSkin'
import useApi from '@src/api'

// ** Third Party Components
import toast from 'react-hot-toast'
// import { useDispatch } from 'react-redux'
import { useForm, Controller } from 'react-hook-form'
import { X } from 'react-feather'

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

const defaultValues = {
  email: ''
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

const ForgotPassword = () => {
  const { skin } = useSkin()
  //const dispatch = useDispatch()
  //const navigate = useNavigate()

  const {
    control,
    setError,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({ defaultValues })

  const illustration = skin === 'dark' ? 'login-v2-dark.svg' : 'login-v2.svg',
    source = require(`@src/assets/images/pages/${illustration}`).default,
    kalyna = require(`@src/assets/images/backgrounds/Kalyna_2x.svg`).default,
    logoPng = require(`@src/assets/images/logo/logo-1.png`).default

  const onSubmit = data => {
    if (Object.values(data).every(field => field.length > 0)) {
      useApi
        .authForgot(data.email)
        .then(res => {
          console.log(res.data)
          
          // dispatch(handleLogin({
          //   user: res.data.data.user,
          //   token: res.data.data.token
          // }))
          
          // navigate('/')

          toast.success('Інструкції відправлені вам на Email.', {
            duration: 5000
          })
          reset()
        })
        .catch(err => {
          toast.error(err.response.data.message || err)
          // toast(t => (
          //   <ToastErrorContent t={t} error={err.response.data.message || err} />
          // ))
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
            <CardText className='mb-2'>Для отримання інструкції по відновленню доступу необхідно ввести Email</CardText>
            <Form className='auth-login-form mt-2' onSubmit={handleSubmit(onSubmit)}>
              <div className='mb-1'>
                <Label className='form-label' for='login-email'>
                  Email
                </Label>
                <Controller
                  id='email'
                  name='email'
                  control={control}
                  render={({ field }) => (
                    <Input
                      autoFocus
                      type='email'
                      placeholder='admin@school.ua'
                      invalid={errors.email && true}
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
              <span className='me-25'>Згадали пароль?</span>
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

export default ForgotPassword
