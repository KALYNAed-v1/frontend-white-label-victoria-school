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
const Wordwall = ({ exercise }) => {
  return (
    <Fragment>
      <Row>
        <iframe
          src={exercise.data.wordwall_integration.url}
          width={'100%'}
          height="480"
          frameborder="0"
          allowfullscreen
        ></iframe>
      </Row>
    </Fragment>
  )
}

export { Wordwall }
