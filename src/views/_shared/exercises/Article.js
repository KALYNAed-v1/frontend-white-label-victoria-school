import { Fragment, useEffect, useState } from "react"
import { Col, Input, Label, Row } from "reactstrap";
import parse from "html-react-parser";
import { LazyLoadImage } from 'react-lazy-load-image-component';

import 'react-lazy-load-image-component/src/effects/blur.css';

/*
  exercise={exercise}
  exerciseNativeIndex={exerciseNativeIndex}
  exerciseSettings={exerciseSettings}
  exerciseUserAnswers={store.userAnswers[exercise.id]}
  exerciseLessonSectionIndex={exerciseLessonSectionIndex}
  selectedSection
  userRole={user.role}
  readOnly={false}
  setAnswer={setAnswer}
  addToVocabulary={addToVocabulary}
*/
const Article = ({
   exercise,
   exerciseUserAnswers,
   setAnswer,
   selectedSection,
   readOnly
}) => {
  const [text, setText] = useState('')

  useEffect(() => {
    setText(exerciseUserAnswers || '')
  }, [exerciseUserAnswers, selectedSection])

  return (
    <Fragment>
      {
        exercise.data.article.image && (
            <LazyLoadImage
              src={ exercise.data.article.image.url }
              placeholderSrc={ exercise.data.article.image.url }
              visibleByDefault={false}
              wrapperClassName={'row pb-2'}
              wrapperProps={{
                style: {
                  display: 'block'
                }
              }}
              effect={"blur"}
            />
        )
      }

      <Col xs={12}>
        <h4>{ parse(exercise.data.article.heading) }</h4>
      </Col>
      { exercise.data.article.type !== 'custom_text' ?
        (
          <Col xs={12}>
            { parse(exercise.data.article.text) }
          </Col>
        ) : null
      }
      { exercise.data.article.type === 'custom_text' ?
        (
          <Col xs={12}>
            <Label className='form-label' for='articleText'>
              Напишіть текст:
            </Label>
            <Input
              disabled={readOnly}
              type='textarea'
              id='articleText'
              rows='5'
              placeholder='Введіть текст статті'
              value={text}
              onChange={(e) => {
                if (e.target.value !== '' && !readOnly) {
                  setText(e.target.value)
                }
              }}
              onBlur={(e) => {
                if (!readOnly) {
                  setAnswer(exercise, {
                    answer: e.target.value
                  })
                }
              }}
            />
          </Col>
        ) : null
      }
    </Fragment>
  )
}

export { Article }
