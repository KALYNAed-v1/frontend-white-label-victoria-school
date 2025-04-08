import { Fragment } from "react"
import { Row } from "reactstrap";
import { LazyLoadImage } from 'react-lazy-load-image-component';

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
const Image = ({ exercise }) => {
  return (
    <Fragment>
        <LazyLoadImage
          src={ exercise.data.image.url }
          placeholderSrc={ exercise.data.image.url }
          visibleByDefault={false}
          wrapperClassName={'row'}
          wrapperProps={{
            style: {
              display: 'block'
            }
          }}
          effect={"blur"}
        />
    </Fragment>
  )
}

export { Image }
