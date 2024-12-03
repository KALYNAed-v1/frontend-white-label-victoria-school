
import moment from 'moment'

import { useEffect, useState, Fragment } from "react"
import { useDispatch, useSelector } from "react-redux"

import {
  ListGroup,
  ListGroupItem,
  Card,
  CardTitle,
  Badge,
  CardHeader,
  CardBody,
  Button,
  CardText
} from 'reactstrap';

import Spinner from '@src/@core/components/spinner/Loading-spinner'

import { getHomeworkList } from "./store"

// ** Custom Components
import Sidebar from '@components/sidebar'
import { Link } from 'react-router-dom';


const HomeWorkModal = ({ opened, close, classId }) => {
  const dispatch = useDispatch()
  const store = useSelector(state => state.schoolAdminAllClassesHomeworkModal)

  useEffect(() => {
    if (classId) {
      dispatch(getHomeworkList(classId))
    }
  }, [classId])
  
  const renderLoader = () => {
    return (
      <Spinner />
    )
  }

  const renderHomeworks = () => {
    return (
      <Fragment>
        { 
          store.data.map(item => {
            let status = <Badge color="info">Не виконана</Badge>

            switch(item.status) {
              case 0:
                status = <Badge color="info">Не виконана</Badge>
              break;

              case 1:
                status = <Badge color="success">Виконана</Badge>
              break;

              case 2:
                status = <Badge color="warning">На перевірці</Badge>
              break;
            }

            return (
              <Card className='card-transaction'>
                <CardBody>
                  <div key={item.id} className='transaction-item'>
                    <div className='d-flex'>
                      <div>
                        <Link to={`/all-classes/${classId}/homework/${item.id}`}>
                          <h6 className='transaction-title'>Домашня робота №{item.index}</h6>
                        </Link>
                        <smalll>від {moment(item.createdAt).format('DD.MM.YYYY')}</smalll>
                      </div>
                    </div>
                    {status}
                  </div>
                </CardBody>
              </Card>
            )
          })
        }
      </Fragment>
    )
  }

  return (
    <Sidebar
      size='lg'
      open={opened}
      title='Домашні роботи'
      headerClassName='mb-1'
      contentClassName='pt-0'
      toggleSidebar={close}
    >
      <Fragment>
        { store.isLoading && renderLoader() }
        { !store.isLoading && renderHomeworks() }
      </Fragment>
    </Sidebar>
  )
}

export default HomeWorkModal
