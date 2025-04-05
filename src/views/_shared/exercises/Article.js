import { Fragment, useEffect, useState } from "react"
import { Col, Input, Label, Row } from "reactstrap";
import parse from "html-react-parser";
import { LazyLoadImage } from 'react-lazy-load-image-component';

import 'react-lazy-load-image-component/src/effects/blur.css';

const Article = ({ exercise, store, setAnswer, role }) => {
  const [text, setText] = useState('')

  useEffect(() => {
    if (store?.userAnswers && store?.userAnswers[exercise.id]) {
      setText(store?.userAnswers[exercise.id])
    } else if (store?.myAnswers && store?.myAnswers[exercise.id]) {
      setText(store?.myAnswers[exercise.id])
    }
  }, [store?.userAnswers, store?.myAnswers])

  return (
    <Fragment>
      {
        exercise.data.article.image && (
          <Row className={'pb-2'}>
            <LazyLoadImage
              src={ exercise.data.article.image.url }
              placeholderSrc={ exercise.data.article.image.url }
              visibleByDefault={false}
              style={{
                maxWidth: "-webkit-fill-available"
              }}
              effect={"blur"}
            />
          </Row>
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
              disabled={false}
              type='textarea'
              id='articleText'
              rows='5'
              placeholder='Введіть текст статті'
              value={text}
              onChange={(e) => {
                if (e.target.value !== '') {
                  setText(e.target.value)
                }
              }}
              onBlur={(e) => {
                setAnswer(exercise, {
                  answer: e.target.value
                })
              }}
            />
          </Col>
        ) : null
      }
    </Fragment>
  )
}

export { Article }
