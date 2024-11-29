import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { Button } from 'reactstrap'
import { Eye} from "react-feather"

const Section = (props) => {
  const navigate = useNavigate()

  return props.lessons.map((lesson, index2) => {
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
            <div className='mt-50 mt-sm-0'>
              <Button outline className='btn-icon me-1' onClick={() => {
                navigate(`/handbook/${lesson.id}`)
              }}>
                <Eye className='font-medium-3' />
              </Button>
              
            </div>
          </div>
        </div>
      </div>
    )
  })
}

export default Section
