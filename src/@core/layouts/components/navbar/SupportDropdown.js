import { HelpCircle } from 'react-feather'
import { UncontrolledDropdown, DropdownMenu, DropdownItem, DropdownToggle } from 'reactstrap'

const SupportDropdown = () => {
  
  const openUrlInNewTab = (url) => {
    window.open(url, '_blank').focus()
  }

  return (
    <UncontrolledDropdown href='/' tag='li' className='nav-item' onClick={e => e.preventDefault()}>
      <DropdownToggle href='/' tag='a' className='nav-link' onClick={e => e.preventDefault()}>
        
        <HelpCircle className='selected-language me-1' />
        
      </DropdownToggle>
      <DropdownMenu className='mt-0' end>
        <DropdownItem href='/' tag='a' onClick={e => openUrlInNewTab('https://t.me/KALYNAEducation')}>
          <span className='ms-1'>Звʼязатись з підтримкою</span>
        </DropdownItem>
      </DropdownMenu>
    </UncontrolledDropdown>
  )
}

export default SupportDropdown
