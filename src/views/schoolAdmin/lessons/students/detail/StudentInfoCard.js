import Avatar from '@components/avatar'
import { Fragment } from 'react'
import { Card, CardBody } from 'reactstrap'


const StudentInfoCard = ({ student, openEditModal }) => {
  const renderStudentImg = () => {
    if (student !== null && student.avatar) {
      return (
        <img
          height='110'
          width='110'
          alt='user-avatar'
          src={student.avatar.originalUrl}
          className='img-fluid rounded mt-3 mb-2'
        />
      )
    } else {
      return (
        <Avatar
          initials
          color={'light-primary'}
          className='rounded mt-3 mb-2'
          content={`${student.firstName} ${student.lastName}`}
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
              {renderStudentImg()}
              <div className='d-flex flex-column align-items-center text-center'>
                <div className='user-info'>
                  <h4>{student !== null ? `${student.firstName} ${student.lastName}` : 'N/A'}</h4>
                </div>
              </div>
            </div>
          </div>
          <div className='d-flex justify-content-around my-2 pt-75'>
            
          </div>
          <h4 className='fw-bolder pb-50 mb-1'>Основна інформація</h4>
          <div className='info-container'>
            {student !== null ? (
              <ul className='list-unstyled'>
                <li className='mb-75'>
                  <span className='fw-bolder me-25'>Повне ім'я:</span>
                  <span>{student.firstName} {student.lastName}</span>
                </li>
              </ul>
            ) : null}
          </div>
        </CardBody>
      </Card>
    </Fragment>
  )
}

export default StudentInfoCard
