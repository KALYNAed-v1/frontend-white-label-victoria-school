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
import { useState } from 'react'

const defaultValues = {
  email: '',
  name: '',
  key: '',
  phone: ''
}

const SignupSchool = () => {
  const { skin } = useSkin()
  //const dispatch = useDispatch()
  //const navigate = useNavigate()
  const [acceptTerms, setAcceptTerms] = useState(false)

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
        .authSignupSchool(data.email, data.name, data.key, data.phone)
        .then(res => {
          console.log(res.data)
          
          // dispatch(handleLogin({
          //   user: res.data.data.user,
          //   token: res.data.data.token
          // }))
          
          // navigate('/')

          toast.success('Подальші інструкції відправлені вам на Email.', {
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
            <CardText className='mb-2'>Щоб розпочати користування сервісом необхідно заповнити форму нижче</CardText>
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
                <Label className='form-label' for='name'>
                  Назва компанії
                </Label>
                <Controller
                  id='name'
                  name='name'
                  control={control}
                  render={({ field }) => (
                    <Input
                      autoFocus
                      type='name'
                      placeholder='School Ua'
                      invalid={errors.name && true}
                      {...field}
                    />
                  )}
                />
              </div>
              <div className='mb-1'>
                <Label className='form-label' for='key'>
                  Псевдонім компанії
                </Label>
                <Controller
                  id='key'
                  name='key'
                  control={control}
                  render={({ field }) => (
                    <Input
                      autoFocus
                      type='key'
                      placeholder='school-ua'
                      invalid={errors.key && true}
                      {...field}
                    />
                  )}
                />
              </div>
              <div className='mb-1'>
                <Label className='form-label' for='phone'>
                  Телефон компанії
                </Label>
                <Controller
                  id='phone'
                  name='phone'
                  control={control}
                  render={({ field }) => (
                    <Input
                      autoFocus
                      type='phone'
                      placeholder='+380440000000'
                      invalid={errors.phone && true}
                      {...field}
                    />
                  )}
                />
              </div>
              <div className='form-check mb-1'>
                <Input type='checkbox' value={acceptTerms} onChange={(e) => setAcceptTerms(e.target.checked)} />
                <Label className='form-check-label' for='remember-me'>
                  Я згоден з правилами користування та політикою конфіденційності
                </Label>
              </div>
              <Button type='submit' color='primary' block disabled={!acceptTerms}>
                Продовжити
              </Button>
            </Form>
            <p className='text-center mt-2'>
              <span className='me-25'>Вже зареєстровані?</span>
              <Link to='/auth/login'>
                <span>Авторизуватись</span>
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

export default SignupSchool
