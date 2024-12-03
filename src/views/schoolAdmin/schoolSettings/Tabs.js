// ** Reactstrap Imports
import { Nav, NavItem, NavLink } from 'reactstrap'

// ** Icons Imports
import { User, Lock, CreditCard } from 'react-feather'

const Tabs = ({ activeTab, toggleTab, data }) => {
  return (
    <Nav pills className='mb-2'>
      <NavItem>
        <NavLink active={activeTab === '1'} onClick={() => toggleTab('1')}>
          <User size={18} className='me-50' />
          <span className='fw-bold'>Основні</span>
        </NavLink>
      </NavItem>
      <NavItem>
        <NavLink active={activeTab === '2'} onClick={() => toggleTab('2')}>
          <Lock size={18} className='me-50' />
          <span className='fw-bold'>Графік роботи</span>
        </NavLink>
      </NavItem>
      {
        data.settings.account.plansType !== 0 ? (
          <NavItem>
            <NavLink active={activeTab === '3'} onClick={() => toggleTab('3')}>
              <Lock size={18} className='me-50' />
              <span className='fw-bold'>Тарифи</span>
            </NavLink>
          </NavItem>
        ) : null
      }
      
      <NavItem>
        <NavLink active={activeTab === '4'} onClick={() => toggleTab('4')}>
          <CreditCard size={18} className='me-50' />
          <span className='fw-bold'>Прийом платежів</span>
        </NavLink>
      </NavItem>
      <NavItem>
        <NavLink active={activeTab === '5'} onClick={() => toggleTab('5')}>
          <CreditCard size={18} className='me-50' />
          <span className='fw-bold'>Оплата за платформу</span>
        </NavLink>
      </NavItem>
    </Nav>
  )
}

export default Tabs
