import { Link, useNavigate } from 'react-router-dom'

import { Button } from 'reactstrap'
import { Clipboard, Eye, EyeOff } from "react-feather"
import { useDispatch } from 'react-redux'

const Section = (props) => {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  return (
    props.lessons.slice().sort((a, b) => parseInt(a.position) - parseInt(b.position)).filter(l => l.isOpened).map((lesson, index2, arr) => {
        let disabled = false

        if (props.selectedCourse.stepByStep) {
            if (props.isPreviousLearned) {
                disabled = arr[index2-1] ? !arr[index2-1].isLearned : true
            } else {
                disabled = true
            }
        }

        return (
        <div className='draggable'>
            <div key={index2} className='d-flex mt-2 draggable-cards'>
                <div className='flex-shrink-0'>
                    <img className='me-1' src={lesson.cover.originalUrl} alt={lesson.name} height='38' width='38' />
                </div>
                <div className='d-flex align-item-center justify-content-between flex-grow-1'>
                    <div className='me-1'>
                    <Link to={`/marathons/${props.marathonId}/lesson/${lesson.id}?course=${lesson.courseId}`}><p className='fw-bolder mb-0'>{lesson.name}</p></Link>
                    <span>{lesson.description || ''}</span>
                    </div>

                    { 
                        <div className='mt-50 mt-sm-0'>
                            <Button outline className='btn-icon me-1' disabled={disabled} onClick={() => {
                                if (!disabled) {
                                    navigate(`/marathons/${props.marathonId}/lesson/${lesson.id}?course=${lesson.courseId}`)
                                } 
                            }}>
                                <Eye className='font-medium-3' />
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
