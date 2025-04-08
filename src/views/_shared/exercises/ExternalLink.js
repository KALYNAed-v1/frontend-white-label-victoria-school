import { Fragment } from "react"
import { Button, Row } from "reactstrap";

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
const ExternalLink = ({ exercise }) => {
  return (
    <Fragment>
      <Row>
        <Button color='primary' outline href={exercise.data.external_link.url} target="_blank">
          Перейти за посиланням
        </Button>
      </Row>
    </Fragment>
  )
}

export { ExternalLink }
