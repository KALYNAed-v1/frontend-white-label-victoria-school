import { Fragment } from "react"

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
const Figma = ({ exercise }) => {
  return (
    <Fragment>
      <iframe width="800" height="450" src={exercise.data.figma.url} allowFullScreen></iframe>
    </Fragment>
  )
}

export { Figma }
