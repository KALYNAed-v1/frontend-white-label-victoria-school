import moment from 'moment'
import { useEffect, useState } from 'react'
import {
  Row,
  Col,
  Modal,
  Input,
  Label,
  ModalBody,
  ModalHeader,
  Button
} from 'reactstrap'

import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import toast from 'react-hot-toast'

import useApi from '@src/api'

const MySwal = withReactContent(Swal)

const StudentsModal = (props) => {
  const [studentsCount, setStudentsCount] = useState(1)

  useEffect(() => {
    if (props.studentsCount) {
      setStudentsCount(props.studentsCount)
    }
  }, [props.studentsCount])

  const onSubmit = () => {
    if (props.activePlan.studentsLimit >= studentsCount) {
      MySwal.fire({
        title: 'Ви впевнені, що хочете зменшити кількість?',
        text: "Увага! Сплачені кошти за кількість студентів не повертаються!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Так, змінити!',
        cancelButtonText: 'Відміна',
        customClass: {
          confirmButton: 'btn btn-primary',
          cancelButton: 'btn btn-outline-danger ms-1'
        },
        buttonsStyling: false
      }).then(function (result) {
        if (result.value) {
          useApi.schoolAdminPayPlatformPlanChangeStudents({
            count: studentsCount
          })
          .then((response) => {
            if (response.data.success) {
              toast.success('Кількість студентів успішно змінено', {
                duration: 5000
              })
    
              setTimeout(() => {
                window.location.reload()
              }, 1000)
            } else {
              if (response.data.notEnoughMoney) {
                toast.error('Недостатньо коштів на балансі. Поповніть свій баланс.', {
                  duration: 5000
                })
              } else {
                toast.error('Щось пішло не так... Спробуйте ще раз.', {
                  duration: 5000
                })
                
              }
            
            }
          })
          .catch((err) => {
            toast.error(err?.response?.data?.message || err, {
              duration: 5000
            })
          })
        }
      })
    } else {
      useApi.schoolAdminPayPlatformPlanChangeStudents({
        count: studentsCount
      })
      .then((response) => {
        if (response.data.success) {
          toast.success('Кількість студентів успішно змінено', {
            duration: 5000
          })

          setTimeout(() => {
            window.location.reload()
          }, 1000)
        } else {
          if (response.data.notEnoughMoney) {
            toast.error('Недостатньо коштів на балансі. Поповніть свій баланс.', {
              duration: 5000
            })
          } else {
            toast.error('Щось пішло не так... Спробуйте ще раз.', {
              duration: 5000
            })
            
          }
        
        }
      })
      .catch((err) => {
        toast.error(err?.response?.data?.error || err, {
          duration: 5000
        })
      })
    }
  }



  return (
    <Modal isOpen={props.opened} toggle={props.closeModal} className='modal-dialog-centered modal-sm'>
      <ModalHeader className='bg-transparent' toggle={props.closeModal}></ModalHeader>
      <ModalBody className='px-sm-5 mx-50 pb-5'>
        <Row tag='form' className='gy-1 pt-75'>
          <Col xs={12}>
            <Label className='form-label' for='duration'>
              Кількість студентів
            </Label>
            <Input
              type='number'
              name='studentsCount'
              id='studentsCount'
              placeholder=''
              value={studentsCount}
              onChange={(e) => {
                setStudentsCount(e.target.value)
              }}
            />
          </Col>

          <Col xs={12} className='text-center mt-1 pt-50'>
            {
              props.activePlan && props.activePlan.studentsLimit < studentsCount && (
                <div className='mt-2 mb-2 mb-md-1'>
                  <h5>Необхідно доплатити: {parseFloat((studentsCount - props.activePlan.studentsLimit) * (props.activePlan.platformPlan.price / 30) * moment(props.activePlan.expiredAt).diff(moment(), 'days')).toFixed(2)} UAH</h5>
                  <span>+{(studentsCount - props.activePlan.studentsLimit) * props.activePlan.platformPlan.price} UAH / місяць</span>
                </div>
              )
            }
            <Button className='me-1' color='primary' onClick={onSubmit}>
              Зберегти
            </Button>
          </Col>
        </Row>
      </ModalBody>
    </Modal>
  )
}

export default StudentsModal
