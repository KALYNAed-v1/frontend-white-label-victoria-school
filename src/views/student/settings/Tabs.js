// ** Reactstrap Imports
import { Nav, NavItem, NavLink } from 'reactstrap'

// ** Icons Imports
import { User, Lock, CreditCard } from 'react-feather'

const Tabs = ({ activeTab, toggleTab, user, school }) => {
  return (
    <Nav pills className='mb-2'>
      <NavItem>
        <NavLink active={activeTab === '1'} onClick={() => toggleTab('1')}>
          <User size={18} className='me-50' />
          <span className='fw-bold'>Інформація</span>
        </NavLink>
      </NavItem>
      <NavItem>
        <NavLink active={activeTab === '2'} onClick={() => toggleTab('2')}>
          <Lock size={18} className='me-50' />
          <span className='fw-bold'>Безпека</span>
        </NavLink>
      </NavItem>

      { 
        user.role === 'student' && school.plansType === 1 ? (
          <NavItem>
            <NavLink active={activeTab === '3'} onClick={() => toggleTab('3')}>
              <CreditCard size={18} className='me-50' />
              <span className='fw-bold'>Оплата</span>
            </NavLink>
          </NavItem>
        ) : null
      }
      
    </Nav>
  )
}

export default Tabs
