import { useEffect, useState } from "react"

import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'

import { ReactSortable } from 'react-sortablejs'
import { Button, UncontrolledTooltip } from 'reactstrap'

import { changeLessonPosition } from "./store"
import { Clipboard, Edit, Eye, Upload, X } from "react-feather"

const Section = (props) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { school } = useSelector(state => state.auth)

  const [lessons, setLessons] = useState(props.lessons || [])

  useEffect(() => {
    if (JSON.stringify(props.lessons) !== JSON.stringify(lessons)) {
      const newPositions = [];

      lessons.forEach((item, i) => {
        newPositions.push({
          id: item.id,
          position: i
        })
      })
      dispatch(changeLessonPosition({
        courseId: props.selectedCourse.id,
        courseSectionId: null,
        data: {
          positions: newPositions
        }
      }))
    }
  }, [lessons])

  useEffect(() => {
    setLessons(props.lessons)
  }, [props.lessons])

  return (
    <ReactSortable
      group={{
        name: 'lessons',
        put: false,
        pull: false
      }}
      className='row sortable-row' 
      list={lessons} 
      setList={(currentList, sortable, _store) => {
        if (_store.dragging && _store.dragging.props && JSON.stringify(_store.dragging.props.list) !== JSON.stringify(currentList)) {
          if ((school.key == 'tec' && props.selectedCourse.isKalynaAcademy) || !props.selectedCourse.isKalynaAcademy) {
            setLessons(currentList)
          }
        }
      }}
      animation={500}
      delayOnTouchStart={true}
      delay={2}
    >
      {
        lessons.map((lesson, index2) => {
          let content = null

          if ((school.key == 'tec' && props.selectedCourse.isKalynaAcademy) || !props.selectedCourse.isKalynaAcademy) {
            content = (
              <div className='mt-50 mt-sm-0'>
                <Button outline className='btn-icon me-1' id={`school-admin-courses-lessons-view-${lesson.id}`} onClick={() => {
                  navigate(`/courses/${props.selectedCourse.id}/lessons/${lesson.id}`)
                }}>
                  <Eye className='font-medium-3' />
                </Button>
                <UncontrolledTooltip placement='top' target={`school-admin-courses-lessons-view-${lesson.id}`}>
                  Переглянути
                </UncontrolledTooltip>
                <Button outline className='btn-icon me-1' id={`school-admin-courses-lessons-copy-${lesson.id}`}onClick={() => {
                  props.setSelectedLessonCopy(lesson.id)
                }}>
                  <Clipboard className='font-medium-3' />
                </Button>
                <UncontrolledTooltip placement='top' target={`school-admin-courses-lessons-copy-${lesson.id}`}>
                  Копіювати
                </UncontrolledTooltip>
                <Button outline className='btn-icon me-1' id={`school-admin-courses-lessons-move-${lesson.id}`} onClick={() => {
                  props.setSelectedLessonMove(lesson.id)
                }}>
                  <Upload className='font-medium-3' />
                </Button>
                <UncontrolledTooltip placement='top' target={`school-admin-courses-lessons-move-${lesson.id}`}>
                  Перемістити
                </UncontrolledTooltip>
                <Button outline className='btn-icon me-1' id={`school-admin-courses-lessons-edit-${lesson.id}`}onClick={() => {
                  props.setSelectedLesson(lesson.id)
                  props.setShowEditLessonModal(true)
                }}>
                  <Edit className='font-medium-3' />
                </Button>
                <UncontrolledTooltip placement='top' target={`school-admin-courses-lessons-edit-${lesson.id}`}>
                  Редагувати
                </UncontrolledTooltip>
                <Button outline color="danger" className='btn-icon' id={`school-admin-courses-lessons-delete-${lesson.id}`} onClick={() => {
                  props.handleDeleteLessonClick(props.selectedCourse.id, lesson.id)
                }}>
                  <X className='font-medium-3' />
                </Button>
                <UncontrolledTooltip placement='top' target={`school-admin-courses-lessons-delete-${lesson.id}`}>
                  Видалити
                </UncontrolledTooltip>
              </div>
            )
          } else if (school.key != 'tec' && props.selectedCourse.isKalynaAcademy && school.canCopyFromKalynaAcademy) {
            content = (
              <div className='mt-50 mt-sm-0'>
                <Button outline className='btn-icon me-1' id={`school-admin-courses-lessons-view-${lesson.id}`} onClick={() => {
                  navigate(`/courses/${props.selectedCourse.id}/lessons/${lesson.id}`)
                }}>
                  <Eye className='font-medium-3' />
                </Button>
                <UncontrolledTooltip placement='top' target={`school-admin-courses-lessons-view-${lesson.id}`}>
                  Переглянути
                </UncontrolledTooltip>
                <Button outline className='btn-icon me-1' id={`school-admin-courses-lessons-copy-${lesson.id}`}onClick={() => {
                  props.setSelectedLessonCopy(lesson.id)
                }}>
                  <Clipboard className='font-medium-3' />
                </Button>
                <UncontrolledTooltip placement='top' target={`school-admin-courses-lessons-copy-${lesson.id}`}>
                  Копіювати
                </UncontrolledTooltip>
              </div>
            )
          } else if (school.key != 'tec' && props.selectedCourse.isKalynaAcademy && !school.canCopyFromKalynaAcademy) {
            content = (
              <div className='mt-50 mt-sm-0'>
                <Button outline className='btn-icon me-1' id={`school-admin-courses-lessons-view-${lesson.id}`} onClick={() => {
                  navigate(`/courses/${props.selectedCourse.id}/lessons/${lesson.id}`)
                }}>
                  <Eye className='font-medium-3' />
                </Button>
                <UncontrolledTooltip placement='top' target={`school-admin-courses-lessons-view-${lesson.id}`}>
                  Переглянути
                </UncontrolledTooltip>
              </div>
            )
          }

          return (
            <div className='draggable'>
              <div key={index2} className='d-flex mt-2 draggable-cards'>
                <div className='flex-shrink-0'>
                  <img className='me-1' src={lesson.cover.originalUrl} alt={lesson.name} height='38' width='38' />
                </div>
                <div className='d-flex align-item-center justify-content-between flex-grow-1'>
                  <div className='me-1'>
                    <p className='fw-bolder mb-0'>{lesson.name}</p>
                    <span>{lesson.description || ''}</span>
                  </div>

                  { content }
                  
                </div>
              </div>
            </div>
          )
        })
      }
    </ReactSortable>
  )
  
  
  
  
}

export default Section
