import moment from 'moment'

import { useEffect, Fragment } from "react"
import { useDispatch, useSelector } from "react-redux"

import { Badge, Card, CardHeader, CardTitle, CardBody, CardFooter, Button } from 'reactstrap'

import Spinner from '@src/@core/components/spinner/Loading-spinner'

import { getHomeworkList } from "./store"
import { Link } from 'react-router-dom'


const ClassHomeworkBlock = ({ classId, openHomeworkModal }) => {
  const dispatch = useDispatch()
  const store = useSelector(state => state.schoolAdminAllClassesHomeworkBlock)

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
              <div key={item.id} className='transaction-item'>
                <div className='d-flex'>
                  <div>
                    <Link to={`/all-classes/${classId}/homework/${item.id}`}>
                      <h6 className='transaction-title'>Домашня робота №{item.index}</h6>
                    </Link>
                    <smalll>від {moment(item.createdAt).format('DD.MM.YYYY')}</smalll>
                  </div>
                </div>
                { status }
              </div>
            )
          })
        }
      </Fragment>
    )
  }

  if (store.isLoading) {
    return renderLoader()
  }

  return (
    <Fragment>
      <Card className='card-transaction'>
        <CardHeader>
          <CardTitle tag='h4'>Домашні роботи</CardTitle>
        </CardHeader>
        <CardBody>
          { renderHomeworks() }
        </CardBody>
        <CardFooter className='d-flex'>
          <Button onClick={openHomeworkModal}>Подивитись всі</Button>
        </CardFooter>
      </Card>
    </Fragment>
  )
}

export default ClassHomeworkBlock