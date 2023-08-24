import Avatar from '@components/avatar'
import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { Badge, Button, Card, CardBody } from 'reactstrap'

const GroupInfoCard = ({ group }) => {

  const renderGroupImg = () => {
    if (group !== null && group.logo) {
      return (
        <img
          height='110'
          width='110'
          alt='user-avatar'
          src={group.logo.originalUrl}
          className='img-fluid rounded mt-3 mb-2'
        />
      )
    } else {
      return (
        <Avatar
          initials
          color={'light-primary'}
          className='rounded mt-3 mb-2'
          content={`${group.name}`}
          contentStyles={{
            borderRadius: 0,
            fontSize: 'calc(48px)',
            width: '100%',
            height: '100%'
          }}
          style={{
            height: '110px',
            width: '110px'
          }}
        />
      )
    }
  }

  return (
    <Fragment>
      <Card>
        <CardBody>
          <div className='user-avatar-section'>
            <div className='d-flex align-items-center flex-column'>
              {renderGroupImg()}
              <div className='d-flex flex-column align-items-center text-center'>
                <div className='user-info'>
                  <h4>{group !== null ? `${group.name}` : 'N/A'}</h4>
                  {group !== null ? (
                    <Badge color={'light-info'} className='text-capitalize'>
                      {'Some text'}
                    </Badge>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
          <div className='d-flex justify-content-around my-2 pt-75'>
            
          </div>
          <h4 className='fw-bolder pb-50 mb-1'>Основна інформація</h4>
          <div className='info-container'>
            {group !== null ? (
              <ul className='list-unstyled'>
                <li className='mb-75'>
                  <span className='fw-bolder me-25'>Назва групи:</span>
                  <span>{group.name}</span>
                </li>
                
              </ul>
            ) : null}
          </div>
          <div className='d-flex justify-content-center pt-2'>
            <Button color='primary' onClick={() => {}}>
              Редагувати
            </Button>
            <Button className='ms-1' color='danger' outline onClick={() => {}}>
              Видалити
            </Button>
          </div>

          <hr />

          <h4 className='fw-bolder pb-50 mb-1'>Про вчителя</h4>
          <div className='info-container'>
            {group !== null && group.class && group.class.teacher ? (
              <ul className='list-unstyled'>
                <li className='mb-75'>
                  <span className='fw-bolder me-25'>Вчитель:</span>
                  <Link to={`/users/teachers/${group.class.teacher.id}`}>
                    <span>{group.class.teacher.firstName} {group.class.teacher.lastName}</span>
                  </Link>
                </li>
                
              </ul>
            ) : null}
          </div>
          <div className='d-flex justify-content-center pt-2'>
            <Button color='primary' onClick={() => {}}>
              Змінити
            </Button>
          </div>
        </CardBody>
      </Card>
    </Fragment>
  )
}

export default GroupInfoCard
