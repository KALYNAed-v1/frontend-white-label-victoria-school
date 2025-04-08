import UserDropdown from './UserDropdown'
import SupportDropdown from './SupportDropdown'

const NavbarUser = props => {
  return (
    <ul className='nav navbar-nav align-items-center ms-auto'>
      <SupportDropdown />
      <UserDropdown />
    </ul>
  )
}
export default NavbarUser
