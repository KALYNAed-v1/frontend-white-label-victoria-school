// ** React Imports
import { Fragment, useEffect, useState } from 'react'

// ** Reactstrap Imports
import {
  Row,
  Col,
  Modal,
  Input,
  Label,
  Button,
  ModalBody,
  ModalHeader,
} from 'reactstrap'

import toast from 'react-hot-toast'
import useApi from '@src/api'
import { useDispatch, useSelector } from 'react-redux'
import Spinner from '@src/@core/components/spinner/Loading-spinner'
import { getMarathonsMemberModules, toggleMarathonsMemberModule } from './store'


const ModulesModal = (props) => {
  const show = !!props.userId
  const dispatch = useDispatch()

  const store = useSelector(state => state.schoolAdminMarathonsViewMembersModules)

  console.log('props ', props)

  useEffect(() => {
    if (props.userId && props.marathonId && props.userId) {
      dispatch(getMarathonsMemberModules({
        marathonId: props.marathonId,
        userId: props.userId
      }))
    }
  }, [props.userId])
  
  const renderLoader = () => {
    return (<Spinner />)
  }

//   const onSubmit = () => {
//     useApi
//       .schoolAdminMarathonsInvite(props.marathonId, { email })
//       .then(res => {
//         props.closeModal()
//         setEmail('')
//         toast.success('Запрошення успішно відправлено', {
//           duration: 5000
//         })
//         dispatch(getMarathonsMembers(payload.marathonId))
//       })
//       .catch(err => {
//         toast.error(err.response.data.message || err, {
//           duration: 5000
//         })
//       })
//   }

  console.log(store)

  return (
    <Fragment>
      <Modal isOpen={show} backdrop="static" toggle={props.closeModal} className='modal-dialog-centered modal-lg'>
        <ModalHeader className='bg-transparent' toggle={props.closeModal}></ModalHeader>
        <ModalBody className='px-sm-5 mx-50 pb-5'>
          {
            store.isLoading ? renderLoader() : (
              
              <Fragment>
                <div className='text-center mb-4'>
                  <h1 className='mb-1'>Доступи до модулів</h1>
                </div>
                {
                  store.data ? store.data.map(course => {
                    return (
                      <Fragment>
                        <div className='text-center mb-2'>
                          <h4 className='mb-1'>{course.name}</h4>
                        </div>
                        {
                          course.courseSections.map(section => {
                            return (
                              <div className='d-flex mt-2 draggable-cards'>
                                <div className='flex-shrink-0'>
                                    <img className='me-1' src={section.cover.originalUrl} alt={section.name} height='38' width='38' />
                                </div>
                                <div className='d-flex align-item-center justify-content-between flex-grow-1'>
                                    <div className='me-1'>
                                      <p className='fw-bolder mb-0'>{section.name}</p>
                                    </div>

                                    {
                                        <div className='mt-50 mt-sm-0'>
                                            <Button outline className='btn-icon me-1' onClick={() => {
                                              dispatch(toggleMarathonsMemberModule({
                                                marathonId: props.marathonId,
                                                userId: props.userId,
                                                sectionId: section.id
                                              }))
                                            }}>
                                                { section.isOpened ? 'Приховати' : 'Відкрити' }
                                            </Button>
                                        </div>
                                    }
                                    
                                </div>
                            </div>
                            )
                          })
                        }
                      </Fragment>
                    )
                  }) : null
                }
                



                
                
              </Fragment>
            )
          }
          
        </ModalBody>
      </Modal>
    </Fragment>
  )
}

export default ModulesModal
