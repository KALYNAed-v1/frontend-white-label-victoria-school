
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

import { getLearnedLessonsList } from "./store"

// ** Custom Components
import Sidebar from '@components/sidebar'
import { Link } from 'react-router-dom';


const LearnedLessonsModal = ({ opened, close, classId }) => {
  const dispatch = useDispatch()
  const store = useSelector(state => state.schoolAdminAllClassesLearnedLessonsModal)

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
              <Card className='card-transaction'>
                <CardBody>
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
      title='Пройдені матеріали'
      headerClassName='mb-1'
      contentClassName='pt-0'
      toggleSidebar={close}
    >
      <Fragment>
        { store.isLoading && renderLoader() }
        { !store.isLoading && renderLearnedLessons() }
      </Fragment>
    </Sidebar>
  )
}

export default LearnedLessonsModal
