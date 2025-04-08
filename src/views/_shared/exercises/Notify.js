import { Fragment } from "react"
import { Alert } from "reactstrap";
import parse from 'html-react-parser'

/*
  exercise={exercise}
  exerciseNativeIndex={exerciseNativeIndex}
  exerciseSettings={exerciseSettings}
  exerciseUserAnswers={store.userAnswers[exercise.id]}
  exerciseLessonSectionIndex={exerciseLessonSectionIndex}
  userRole={user.role}
  readOnly={false}
  setAnswer={setAnswer}
  addToVocabulary={addToVocabulary}
*/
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
