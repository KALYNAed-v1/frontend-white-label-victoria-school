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
const Pdf = ({ exercise }) => {
  return (
    <Fragment>
      <Row>
        <iframe src={exercise.data.pdf.url} width="640" height="640" allow="autoplay"></iframe>
      </Row>
    </Fragment>
  )
}

export { Pdf }
