// ** React Imports
import { Link } from 'react-router-dom'

// ** Reactstrap Imports
import { Button } from 'reactstrap'

// ** Custom Hooks
import { useSkin } from '@hooks/useSkin'

// ** Styles
import '@styles/base/pages/page-misc.scss'

const Error = () => {
  // ** Hooks
  const { skin } = useSkin()

  const illustration = skin === 'dark' ? 'login-v2-dark.svg' : 'login-v2.svg',
    source = require(`@src/assets/images/pages/${illustration}`).default,
    logoPng = require(`@src/assets/images/logo/logo-1.png`).default

  return (
    <div className='misc-wrapper'>
      <Link className='brand-logo' to='/' onClick={e => e.preventDefault()}>
          <img src={logoPng} height={32} width={32} />
        <h2 className='brand-text text-primary ms-1'>KALYNA education</h2>
      </Link>
      <div className='misc-inner p-2 p-sm-3'>
        <div className='w-100 text-center'>
          <h2 className='mb-1'>Доступ обмежено 🕵🏻‍♀️</h2>
          <p className='mb-2'>Упс! 😖 Термін дії тарифннного плану закіннчився. Зв'яжіться з адміністратором вашої школи.</p>
          <Button tag={Link} to='/' color='primary' className='btn-sm-block mb-2'>
            Оновити сторінку
          </Button>
          <img className='img-fluid' src={source} alt='Термін дії тарифннного плану закіннчився' />
        </div>
      </div>
    </div>
  )
}
export default Error
