import { Fragment } from "react"
import { Alert } from "reactstrap";
import parse from 'html-react-parser'

const Notify = ({ exercise }) => {
  return (
    <Fragment>
      <Alert color={exercise.data.notify.color}>
        <div className='alert-body'>
          {parse(exercise.data.notify.text)}
        </div>
      </Alert>
    </Fragment>
  )
}

export { Notify }
