import { Fragment, useEffect, useState } from "react"
import { Col, Input, Label, Row } from "reactstrap";
import parse from "html-react-parser";
import { LazyLoadImage } from 'react-lazy-load-image-component';

const Article = ({ exercise, store, setAnswer, sectionPosition, role }) => {
  const [text, setText] = useState('')

  useEffect(() => {
    setText(store.userAnswers[exercise.id] || '')
  }, [store.userAnswers, sectionPosition])

  return (
    <Fragment>
      {
        exercise.data.article.image && (
          <Row className={'pb-2'}>
            <LazyLoadImage
              src={ exercise.data.article.image.url }
              visibleByDefault={true}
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
