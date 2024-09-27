// ** Reactstrap Imports
import { Nav, NavItem, NavLink } from 'reactstrap'

// ** Icons Imports
import { Tool, CreditCard, Link } from 'react-feather'

const Tabs = ({ activeTab, toggleTab }) => {
  return (
    <Nav pills className='mb-2'>
      <NavItem>
        <NavLink active={activeTab === 'maintenance'} onClick={() => toggleTab('maintenance')}>
          <Tool size={18} className='me-50' />
          <span className='fw-bold'>Технічні роботи</span>
        </NavLink>
      </NavItem>
      <NavItem>
        <NavLink active={activeTab === 'fondy'} onClick={() => toggleTab('fondy')}>
          <CreditCard size={18} className='me-50' />
          <span className='fw-bold'>Fondy</span>
        </NavLink>
      </NavItem>
      <NavItem>
        <NavLink active={activeTab === 'customLinks'} onClick={() => toggleTab('customLinks')}>
          <Link size={18} className='me-50' />
          <span className='fw-bold'>Custom links</span>
        </NavLink>
      </NavItem>
    </Nav>
  )
}

export default Tabs
