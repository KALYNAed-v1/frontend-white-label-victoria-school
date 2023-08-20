// ** User List Component
import Table from './Table'
// ** Styles
import '@styles/react/apps/app-users.scss'

const ScoolsPlansList = ({ data }) => {
  return (
    <div className='app-user-list'>
      <Table settings={data} />
    </div>
  )
}

export default ScoolsPlansList
