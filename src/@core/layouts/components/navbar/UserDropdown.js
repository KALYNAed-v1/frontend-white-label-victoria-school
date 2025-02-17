// ** React Imports
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'

// ** Custom Components
import Avatar from '@components/avatar'

// ** Utils
import { isUserLoggedIn } from '@utils'

// ** Store & Actions
import { useDispatch, useSelector } from 'react-redux'
import { handleLogout } from '@store/auth'

// ** Third Party Components
import { User, Mail, CheckSquare, MessageSquare, Settings, CreditCard, HelpCircle, Power } from 'react-feather'

// ** Reactstrap Imports
import { UncontrolledDropdown, DropdownMenu, DropdownToggle, DropdownItem } from 'reactstrap'

// ** Default Avatar Image
//import defaultAvatar from '@src/assets/images/portrait/small/avatar-s-11.jpg'

const UserDropdown = () => {
  // ** Store Vars
  const dispatch = useDispatch()

  // ** State
  const [userData, setUserData] = useState(null)
  const user = useSelector((state) => state.auth.user)
  const school = useSelector((state) => state.auth.school)

  //** ComponentDidMount
  useEffect(() => {
    if (isUserLoggedIn() !== null) {
      setUserData(JSON.parse(localStorage.getItem('userData')))
    }
  }, [])

  //** Vars
  let userAvatar = (userData && userData.avatar) || require('@src/assets/images/avatars/avatar-blank.png').default

  if (['schoolAdmin', 'teacher', 'student'].includes(user.role)) {
    if (user.role === 'schoolAdmin') {
      if (school && school.logo) {
        userAvatar = school.logo.originalUrl
      }
    } else {
      if (user.avatar) {
        userAvatar = user.avatar.originalUrl
      } else {
        if (school && school.logo) {
          userAvatar = school.logo.originalUrl
        }
      }
    }
    
  }

  let fullName = `${user['firstName']} ${user['lastName']}`
  let balance = `Баланс: ${(parseInt(user['balance']) / 100).toFixed(2)} UAH`

  if (user.role === 'admin') {
    balance = 'Адміністратор'
  } else if (user.role === 'teacher') {
    balance = school.name || 'N/A'
  } else if (user.role === 'schoolAdmin') {
    fullName = school['name'] || 'N/A'
    balance = `Баланс: ${(parseInt(school['balance']) / 100).toFixed(2)} UAH`
  } else if (user.role === 'student' && school.plansType !== 1) {
    balance = 'Студент'
  }

  return (
    <UncontrolledDropdown tag='li' className='dropdown-user nav-item'>
      <DropdownToggle href='/' tag='a' className='nav-link dropdown-user-link' onClick={e => e.preventDefault()}>
        <div className='user-nav d-sm-flex d-none'>
          <span className='user-name fw-bold'>
            {(user && fullName) || 'N/A' }
          </span>
          <span className='user-status'>{(user && balance) || 'Admin'}</span>
        </div>
        <Avatar img={userAvatar} imgHeight='40' imgWidth='40' />
      </DropdownToggle>
      <DropdownMenu end>
        <DropdownItem tag={Link} to='/settings'>
          <User size={14} className='me-75' />
          <span className='align-middle'>Налаштування</span>
        </DropdownItem>
        <DropdownItem tag={Link} to='/auth/login' onClick={() => dispatch(handleLogout())}>
          <Power size={14} className='me-75' />
          <span className='align-middle'>Вийти</span>
        </DropdownItem>
      </DropdownMenu>
    </UncontrolledDropdown>
  )
}

export default UserDropdown
