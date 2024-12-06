import { Link, useNavigate } from 'react-router-dom'

import { Button } from 'reactstrap'
import { Clipboard, Eye, EyeOff } from "react-feather"
import { useDispatch } from 'react-redux'
import { setSelectedCourseLessonShow, toogleMarathonsCoursesLesson } from '../store'

const Section = (props) => {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  return (
    props.lessons.map((lesson, index2) => {
        return (
        <div className='draggable'>
            <div key={index2} className='d-flex mt-2 draggable-cards'>
                <div className='flex-shrink-0'>
                    <img className='me-1' src={lesson.cover.originalUrl} alt={lesson.name} height='38' width='38' />
                </div>
                <div className='d-flex align-item-center justify-content-between flex-grow-1'>
                    <div className='me-1'>
                    <Link to={`/courses/${lesson.courseId}/lessons/${lesson.id}`}><p className='fw-bolder mb-0'>{lesson.name}</p></Link>
                    <span>{lesson.description || ''}</span>
                    </div>

                    {
                        <div className='mt-50 mt-sm-0'>
                            <Button outline className='btn-icon me-1' onClick={() => {
                                dispatch(setSelectedCourseLessonShow(lesson.id))
                                dispatch(toogleMarathonsCoursesLesson({
                                  marathonId: props.marathonId,
                                  lessonId: lesson.id,
                                  courseId: props.selectedCourse.id,
                                  courseSectionId: props.sectionId
                                }))
                            }}>
                                { lesson.isOpened ? <EyeOff className='font-medium-3' /> : <Eye className='font-medium-3' /> }
                            </Button>
                        </div>
                    }
                    
                </div>
            </div>
        </div>
        )
    })
    
  )
}

export default Section
