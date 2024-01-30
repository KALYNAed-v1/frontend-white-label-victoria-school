import Avatar from '@components/avatar'
import { Fragment } from 'react'
import { Badge, Button, Card, CardBody } from 'reactstrap'

import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

import useApi from '@src/api'

// ** Styles
import '@styles/react/libs/react-select/_react-select.scss'
import { useDispatch } from 'react-redux'

const statusColors = {
  active: 'light-success',
  pending: 'light-warning',
  not_active: 'light-secondary'
}

const statusOptions = [
  { value: 'active', label: 'Активний' },
  { value: 'not_active', label: 'Неактивний' }
]

const MySwal = withReactContent(Swal)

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

  const handleDeleteClick = () => {
    return MySwal.fire({
      title: 'Ви впевнені, що хочете видалити?',
      text: "Дану операцію не можна буде відмінити!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Так, видалити користувача!',
      cancelButtonText: 'Відміна',
      customClass: {
        confirmButton: 'btn btn-primary',
        cancelButton: 'btn btn-outline-danger ms-1'
      },
      buttonsStyling: false
    }).then(function (result) {
      if (result.value) {
        useApi
          .schoolAdminDeleteTeacher(teacher.id)
          .then(() => {
            MySwal.fire({
              icon: 'success',
              title: 'Успіх!',
              text: 'Користувача було успішно видалено.',
              customClass: {
                confirmButton: 'btn btn-success'
              }
            }).then(() => {
              navigate('/lessons/teachers')
            })
          })
          .catch(err => {
            toast.error(err.response.data.message || err, {
              duration: 5000
            })
          })
      }
    })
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
            <Button className='ms-1' color='danger' outline onClick={handleDeleteClick}>
              Видалити
            </Button>
          </div>
        </CardBody>
      </Card>
    </Fragment>
  )
}

export default TeacherInfoCard
