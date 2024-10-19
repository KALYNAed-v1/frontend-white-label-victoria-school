// ** React Imports
// import { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'

// ** Custom Hooks
import { useSkin } from '@hooks/useSkin'
import useApi from '@src/api'

// ** Third Party Components
import toast from 'react-hot-toast'
import { useDispatch, useSelector } from 'react-redux'
import { useForm, Controller } from 'react-hook-form'
// import { Facebook, Twitter, Mail, GitHub, HelpCircle, Coffee, X } from 'react-feather'

// ** Actions
import { handleLogin } from '@store/auth'

// ** Context
// import { AbilityContext } from '@src/utility/context/Can'

// ** Custom Components
//import Avatar from '@components/avatar'
import InputPasswordToggle from '@components/input-password-toggle'

// ** Utils
//import { getHomeRouteForLoggedInUser } from '@utils'

// ** Reactstrap Imports
import { Row, Col, Form, Input, Label, Button, CardText, CardTitle } from 'reactstrap'

// ** Styles
import '@styles/react/pages/page-authentication.scss'
import { useEffect } from 'react'

const defaultValues = {
  password: '',
  email: ''
}

const Login = () => {
  const { skin } = useSkin()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const user = useSelector(state => state.auth.user)

  const {
    control,
    setError,
    handleSubmit,
    formState: { errors }
  } = useForm({ defaultValues })

  const illustration = skin === 'dark' ? 'login-v2-dark.svg' : 'login-v2.svg',
    source = require(`@src/assets/images/pages/${illustration}`).default,
    kalyna = require(`@src/assets/images/backgrounds/Kalyna_2x.svg`).default,
    logoPng = require(`@src/assets/images/logo/logo-1.png`).default

  const onSubmit = data => {
    if (Object.values(data).every(field => field.length > 0)) {
      useApi
        .authSignin(data.email, data.password)
        .then(res => {
          
          dispatch(handleLogin({
            school: res.data.data.school || null,
            user: res.data.data.user,
            token: res.data.data.token
          }))
          
          navigate('/')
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

  useEffect(() => {
    if (user) {
      setTimeout(() => {
        navigate('/')
      }, 100)
    }
  }, [user])

  return (
    <div className='auth-wrapper auth-cover'>
      <Row className='auth-inner m-0'>
        <Link className='brand-logo' to='/' onClick={e => e.preventDefault()}>
            
            <img src={logoPng} height={32} width={32} />
          <h2 className='brand-text text-primary ms-1'>KALYNA education</h2>
        </Link>
        <Col style={{ backgroundColor: '#fff' }} className='d-none d-lg-flex align-items-center' lg='8' sm='12'>
          <div className='w-100 d-lg-flex align-items-center justify-content-center px-5'>
            <img src={kalyna} alt='Login Cover' />
          </div>
        </Col>
        <Col className='d-flex align-items-center auth-bg px-2 p-lg-5' lg='4' sm='12'>
          <Col className='px-xl-2 mx-auto' sm='8' md='6' lg='12'>
            <CardTitle tag='h2' className='fw-bold mb-1'>
              Вітаємо в KALYNA education! 👋
            </CardTitle>
            <CardText className='mb-2'>Для продовження необхідно авторизуватись</CardText>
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
              <div className='mb-1'>
                <div className='d-flex justify-content-between'>
                  <Label className='form-label' for='login-password'>
                    Пароль
                  </Label>
                  <Link to='/auth/forgot-password'>
                    <small>Забули пароль?</small>
                  </Link>
                </div>
                <Controller
                  id='password'
                  name='password'
                  control={control}
                  render={({ field }) => (
                    <InputPasswordToggle className='input-group-merge' invalid={errors.password && true} {...field} />
                  )}
                />
              </div>
              <div className='form-check mb-1'>
                <Input type='checkbox' id='remember-me' />
                <Label className='form-check-label' for='remember-me'>
                  Запам'ятати мене
                </Label>
              </div>
              <Button type='submit' color='primary' block>
                Авторизація
              </Button>
            </Form>
            <p className='text-center mt-2'>
              <span className='me-25'>Представник школи?</span>
              <Link to='/auth/signup/school'>
                <span>Створити обліковий запис</span>
              </Link>
            </p>
            <p className='text-center mt-2'>
              <a target="_blank" href='https://docs.google.com/document/d/1z4otssLmUennsD9wMFQuSApPcSqzy-Kh5yYtaY-FBEM'>
                <span>Політика конфіденційності</span>
              </a>
            </p>
            <p className='text-center mt-2'>
              <a target="_blank" href='https://docs.google.com/document/d/12_jHk0owdy4SDNKFTDEKo0mGfPsVPfN0ikc_1pB9_oA'>
                <span>Публічна оферта</span>
              </a>
            </p>
            
          </Col>
        </Col>
      </Row>
    </div>
  )
}

export default Login
