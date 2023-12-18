// ** Reactstrap Imports
import { Button } from 'reactstrap'
import { Link } from 'react-router-dom'

// ** Custom Hooks
import { useSkin } from '@hooks/useSkin'

// ** Styles
import '@styles/base/pages/page-misc.scss'

const Maintenance = () => {
  // ** Hooks
  const { skin } = useSkin()

  const illustration = skin === 'dark' ? 'under-maintenance-dark.svg' : 'under-maintenance.svg',
    source = require(`@src/assets/images/pages/${illustration}`).default,
    logoPng = require(`@src/assets/images/logo/logo-1.png`).default


  return (
    <div className='misc-wrapper'>
      <a className='brand-logo' href='/'>
        <img src={logoPng} height={32} width={32} />
        <h2 className='brand-text text-primary ms-1'>KALYNA education</h2>
      </a>
      <div className='misc-inner p-2 p-sm-3'>
        <div className='w-100 text-center'>
          <h2 className='mb-1'>Проводяться технічнні роботи 🛠</h2>
          <p className='mb-3'>Ми просимо вибачення за тимчасові незручності, але ми готуємо щось нове для Вас.</p>
          <Button tag={Link} to='/' color='primary' className='btn-sm-block mb-2'>
            Оновити сторінку
          </Button>
          <img className='img-fluid' src={source} alt='Проводяться технічнні роботи' />
        </div>
      </div>
    </div>
  )
}
export default Maintenance
