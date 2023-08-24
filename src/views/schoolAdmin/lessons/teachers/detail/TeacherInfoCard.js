import Avatar from '@components/avatar'
import { Fragment } from 'react'
import { Badge, Button, Card, CardBody } from 'reactstrap'

const TeacherInfoCard = ({ teacher }) => {

  const renderTeacherImg = () => {
    if (teacher !== null && teacher.avatar) {
      return (
        <img
          height='110'
          width='110'
          alt='user-avatar'
          src={teacher.avatar.originalUrl}
          className='img-fluid rounded mt-3 mb-2'
        />
      )
    } else {
      return (
        <Avatar
          initials
          color={'light-primary'}
          className='rounded mt-3 mb-2'
          content={`${teacher.firstName} ${teacher.lastName}`}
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
              {renderTeacherImg()}
              <div className='d-flex flex-column align-items-center text-center'>
                <div className='user-info'>
                  <h4>{teacher !== null ? `${teacher.firstName} ${teacher.lastName}` : 'N/A'}</h4>
                  {teacher !== null ? (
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
            {teacher !== null ? (
              <ul className='list-unstyled'>
                <li className='mb-75'>
                  <span className='fw-bolder me-25'>Повне ім'я:</span>
                  <span>{teacher.firstName} {teacher.lastName}</span>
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
        </CardBody>
      </Card>
    </Fragment>
  )
}

export default TeacherInfoCard
