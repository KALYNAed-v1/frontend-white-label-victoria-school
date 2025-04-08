import { Fragment } from "react"
import { Row } from "reactstrap";
import { LazyLoadImage } from "react-lazy-load-image-component";

import 'react-lazy-load-image-component/src/effects/blur.css';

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
const Gif = ({ exercise }) => {
  return (
    <LazyLoadImage
      src={ exercise.data.gif.url }
      placeholderSrc={ exercise.data.gif.url }
      visibleByDefault={false}
      wrapperClassName={'row'}
      effect={"blur"}
      wrapperProps={{
        style: {
          display: 'block'
        }
      }}
    />
  )
}

export { Gif }
