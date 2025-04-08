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
const LearningApps = ({ exercise }) => {
  return (
    <Fragment>
      <Row>
        <iframe
          src={exercise.data.learningapps_integration.url}
          style={{border:'0px', width:'100%', height:'500px'}}
          allowfullscreen="true"
          webkitallowfullscreen="true"
          mozallowfullscreen="true"
        ></iframe>
      </Row>
    </Fragment>
  )
}

export { LearningApps }
