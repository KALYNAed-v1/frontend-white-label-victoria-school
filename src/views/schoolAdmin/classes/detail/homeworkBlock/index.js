import { useEffect, Fragment } from "react"
import { useDispatch, useSelector } from "react-redux"

import { Badge, Card, CardHeader, CardTitle, CardBody, Button } from 'reactstrap'

import Avatar from '@components/avatar'
import Spinner from '@src/@core/components/spinner/Loading-spinner'

import { getHomeworkList } from "./store"
import { Check, Eye } from "react-feather"


const ClassHomeworkBlock = ({ classId }) => {
  const dispatch = useDispatch()
  const store = useSelector(state => state.schoolAdminClassHomeworkBlock)

  console.log(store)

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
            return (
              <div key={item.id} className='transaction-item'>
                <div className='d-flex'>
                  {/* <Avatar className='rounded' color='success' icon={<Check size={18} />} /> */}
                  <div>
                    <a><h6 className='transaction-title'>Домашня робота №{item.index}</h6></a>
                    <smalll>Step 6 / Meeting 2</smalll>
                  </div>
                </div>
                <Badge color="info">Не виконана</Badge>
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
      </Card>
    </Fragment>
  )
}

export default ClassHomeworkBlock