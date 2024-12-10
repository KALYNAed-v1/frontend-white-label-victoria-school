// ** React Imports
import { useEffect, useState } from 'react'
import { Navigate, useParams, useNavigate } from 'react-router-dom'

// ** Custom Hooks
import useApi from '@src/api'

// ** Third Party Components
import toast from 'react-hot-toast'

import Spinner from '@src/@core/components/spinner/Fallback-spinner'

// ** Reactstrap Imports
import { Row, Col, Form, Input, Label, Button, CardText, CardTitle } from 'reactstrap'

// ** Styles
import '@styles/react/pages/page-authentication.scss'

import { handleLogin } from '@store/auth'
import { useDispatch } from 'react-redux'

const Session = () => {
  const { userId, session } = useParams()
  const [paramsStatus, setParamsStatus] = useState('checking')

  const dispatch = useDispatch()
  const navigate = useNavigate()

  useEffect(() => {
    if (paramsStatus === 'checking') {
      useApi
        .authSessionCheck(userId, session)
        .then((res) => {
          dispatch(handleLogin({
            school: res.data.data.school || null,
            user: res.data.data.user,
            token: res.data.data.token
          }))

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

  if (paramsStatus === 'valid') {
    navigate('/')

    setTimeout(() => {
    window.location.href = '/'
    }, 50)
  }

  return null
}

export default Session
