// ** Reactstrap Imports
import { Nav, NavItem, NavLink } from 'reactstrap'

// ** Icons Imports
import { Book, BookOpen } from 'react-feather'

const Tabs = ({ activeTab, toggleTab }) => {
  return (
    <Nav pills className='mb-2'>
      <NavItem>
        <NavLink active={activeTab === '1'} onClick={() => toggleTab('1')}>
          <BookOpen size={18} className='me-50' />
          <span className='fw-bold'>Уроки</span>
        </NavLink>
      </NavItem>
      <NavItem>
        <NavLink active={activeTab === '2'} onClick={() => toggleTab('2')}>
          <Book size={18} className='me-50' />
          <span className='fw-bold'>Інформація</span>
        </NavLink>
      </NavItem>
    </Nav>
  )
}

export default Tabs
