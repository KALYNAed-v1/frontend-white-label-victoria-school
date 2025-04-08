import { Fragment } from "react"
import { Row } from "reactstrap";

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
const Quizlet = ({ exercise }) => {
  return (
    <Fragment>
      <Row>
        <iframe
          src={exercise.data.quizlet_integration.url}
          width={'100%'}
          height="500"
          scrolling="no"
          frameborder="0"
          allowfullscreen
        ></iframe>
      </Row>
    </Fragment>
  )
}

export { Quizlet }
