import moment from 'moment'

import { useEffect, Fragment } from "react"
import { useDispatch, useSelector } from "react-redux"

import { Badge, Card, CardHeader, CardTitle, CardBody, CardFooter, Button } from 'reactstrap'

import Spinner from '@src/@core/components/spinner/Loading-spinner'

import { getLearnedLessonsList } from "./store"
import { Link } from 'react-router-dom'


const ClassLearnedLessonsBlock = ({ classId, openLearnedLessonsModal }) => {
  const dispatch = useDispatch()
  const store = useSelector(state => state.schoolAdminAllClassesLearnedLessonsBlock)

  useEffect(() => {
    if (classId) {
      dispatch(getLearnedLessonsList(classId))
    }
  }, [classId])
  
  const renderLoader = () => {
    return (
      <Spinner />
    )
  }

  const renderLearnedLessons = () => {
    return (
      <Fragment>
        { 
          store.data.map(item => {
            return (
              <div key={item.id} className='transaction-item'>
                <div className='d-flex'>
                  <div>
                    <Link to={`/courses/${item.courseLesson.course.id}/lessons/${item.courseLesson.id}`}>
                      <h6 className='transaction-title'>
                        {`${item.courseLesson.name} | ${item.courseLesson.courseSection.name}`}
                      </h6>
                    </Link>
                    <small>{`${item.courseLesson.course.name}`}</small>
                  </div>
                </div>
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
          <CardTitle tag='h4'>Пройдені матеріали</CardTitle>
        </CardHeader>
        <CardBody>
          { renderLearnedLessons() }
        </CardBody>
        <CardFooter className='d-flex'>
          <Button onClick={openLearnedLessonsModal}>Подивитись всі</Button>
        </CardFooter>
      </Card>
    </Fragment>
  )
}

export default ClassLearnedLessonsBlock