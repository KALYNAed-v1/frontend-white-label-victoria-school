// ** React Imports
import moment from 'moment'
import { Link, useNavigate } from 'react-router-dom'

// ** Reactstrap Imports
import { Button } from 'reactstrap'
import { useSelector } from 'react-redux'

// ** Custom Hooks
import { useSkin } from '@hooks/useSkin'

// ** Styles
import '@styles/base/pages/page-misc.scss'

const NotFound = () => {
  // ** Hooks
  const { skin } = useSkin()
  const navigate = useNavigate()
  const systemStore = useSelector(state => state.system)
  const maintenance = systemStore.data.find(d => d.key === 'maintenance')

  if (
    maintenance && maintenance.data.status === 'planned' &&
    moment().isSameOrAfter(moment(maintenance.data.startAt), 'minutes') &&
    moment().isSameOrBefore(moment(maintenance.data.endAt), 'minutes')
  ) {
    navigate('/maintenance')
    return null
  }

  const illustration = skin === 'dark' ? 'error-dark.svg' : 'error.svg',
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
          <h2 className='mb-1'>Сторінку не знайдено 🕵🏻‍♀️</h2>
          <p className='mb-2'>Упс! 😖 Такої сторінки на жаль не знайдено.</p>
          <Button tag={Link} to='/' color='primary' className='btn-sm-block mb-2'>
            На головну
          </Button>
          <img className='img-fluid' src={source} alt='Сторінку не знайдено' />
        </div>
      </div>
    </div>
  )
}
export default NotFound
