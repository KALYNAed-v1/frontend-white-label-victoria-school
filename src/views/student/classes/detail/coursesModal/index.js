import React, { Fragment, useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from "react-redux"

import { closeModal, getClassCourseLesson, setSelectedCourse, setSelectedLessonSection, getBack } from './store'
import CardAction from '@components/card-actions'
import { attachCourseLesson } from "../store"

import Spinner from '@src/@core/components/spinner/Loading-spinner'

import LineTo, { SteppedLineTo } from 'react-lineto';
import parse from 'html-react-parser'

// ** Store & Actions
import {  Eye, Mic, } from 'react-feather'


import Select from 'react-select'

import ReactPlayer from 'react-player'
import AudioPlayer from 'react-h5-audio-player'

import { selectThemeColors } from '@utils'

// ** Reactstrap Imports
import { Row, Col, Alert, Button, Card, CardBody, Input, ListGroup, ListGroupItem, Badge, Label, UncontrolledTooltip, CardTitle, UncontrolledPopover, PopoverHeader, PopoverBody, CardHeader, Modal, ModalBody, ModalFooter, ModalHeader } from 'reactstrap'


import '@styles/react/libs/flatpickr/flatpickr.scss'
import 'react-h5-audio-player/lib/styles.css'
import '@styles/base/pages/app-invoice.scss'
import '@styles/react/libs/react-select/_react-select.scss'
import { useNavigate } from 'react-router-dom'


const CoursesModal = ({ classId }) => {
  const store = useSelector(store => store.studentClassCourses)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const renderCourses = () => {
    return (
      <div className='app-user-list'>
        <Row>
        {
          store.data.map((item) => {
            return (
              <Col md='2' className='' key={item.id}>
                <Card onClick={() => dispatch(setSelectedCourse(item.id))}>
                  <img
                    className='img-fluid card-img-top' 
                    //onClick={() => navigate(`/courses/${item.id}`)} 
                    src={item.cover.originalUrl} alt='Card cap'
                    style={{ maxHeight: '325px', height: '325px' }}
                  />
                  <CardBody>
                    <CardTitle tag='h6'>{item.name}</CardTitle>
                    
                  </CardBody>
                </Card>
              </Col>
            )
          })
        }
        </Row>
        
      </div>
    )
  }

  const renderLessons = () => {
    const selectedCourse = store.data.find(item => item.id === store.selectedCourse)
    
    return selectedCourse.courseSections
        .slice()
        .sort((a, b) => {
          return parseInt(a.position) - parseInt(b.position);
        })
        .map((item) => {
          return (
            <Row>
              <Col md='12' sm='12'>
                <CardAction title={item.name} actions='collapse'>
                  <CardBody className='pt-0'>
                    <Row className='mb-1'>
                      <Col md='1' sm='1'>
                        <div className='me-25'>
                          <img className='rounded me-50' src={item.cover.originalUrl} alt='Generic placeholder image' height='100' width='100' />
                        </div>
                      </Col>
                    </Row>
                    <hr />
                    {item.courseLessons.slice().sort((a, b) => { return parseInt(a.position) - parseInt(b.position); }).map((lesson, index2) => {
                      return (
                        <div key={index2} className='d-flex mt-2'>
                          <div className='flex-shrink-0'>
                            <img className='me-1' src={lesson.cover.originalUrl} alt={lesson.name} height='38' width='38' />
                          </div>
                          <div className='d-flex align-item-center justify-content-between flex-grow-1'>
                            <div className='me-1'>
                              <p className='fw-bolder mb-0'>{lesson.name}</p>
                              <span>{lesson.description || ''}</span>
                            </div>
                            
                            <div className='mt-50 mt-sm-0'>
                              <Button outline color="danger" className='btn-icon me-1' onClick={() => {
                                dispatch(closeModal())
                                navigate(`/classes/${classId}?lesson=${lesson.id}`)
                                // dispatch(getClassCourseLesson({
                                //   lessonId: lesson.id,
                                //   courseId: selectedCourse.id
                                // }))
                              }}>
                                <Eye size={18} />
                              </Button>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </CardBody>
                </CardAction>
              </Col>
            </Row>
          )
        })    
  }

  return (
    <Modal
        isOpen={store.isModalOpened}
        toggle={() => dispatch(closeModal())}
        className={`modal-dialog-centered modal-fullscreen`}
      >
        <ModalHeader toggle={() => dispatch(closeModal())}>
          
        </ModalHeader>
        <ModalBody>
          <Fragment>
              {store.data.length > 0 && !store.selectedCourse && renderCourses()}
              {store.data.length > 0 && store.selectedCourse && !store.selectedLesson && !store.isLessonLoading && renderLessons()}
              {store.data.length > 0 && store.selectedCourse && !store.selectedLesson && store.isLessonLoading && renderLessonLoading()}
              {/* {store.data.length > 0 && store.selectedCourse && store.selectedLesson && renderLesson()} */}
          </Fragment>
        </ModalBody>
        <ModalFooter>
          <Button color='primary' onClick={() => dispatch(getBack())} outline>
            {'< Повернутись'}
          </Button>
          
          <Button color='primary' onClick={() => dispatch(closeModal())} outline>
            Закрити
          </Button>
        </ModalFooter>
      </Modal>
  )
}

export default CoursesModal