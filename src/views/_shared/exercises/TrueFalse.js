import { Fragment } from "react"
import { Card, CardBody, CardTitle, Col, Row } from "reactstrap";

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
const TrueFalse = ({
   exercise,
   exerciseUserAnswers,
   userRole,
   readOnly,
   selectedSection,
   setAnswer
}) => {
  return (
    <Fragment>
      <Row>
        {exercise.data.true_false.map((prediction, i) => {
          const userAnswer = exerciseUserAnswers?.find(ma => ma.index === prediction.index) || null
          let border = 'secondary'

          if (userAnswer) {
            if (userAnswer.state === userAnswer.answer) {
              border = 'success'
            } else {
              border = 'danger'
            }
          }

          return (
            <Fragment>
              <span className='d-block text-start'>
                <h5>{i+1}. {prediction.sentence}</h5>
              </span>

              <Row className='justify-content-around mt-1'>
                <Col md={4}>
                  <Card
                    className={`bg-transparent justify-content-center ${userAnswer && userAnswer.answer === 1 ? 'border-' + border : 'border-secondary'} shadow-none`}
                    onClick={() => {
                      if (!userAnswer && !readOnly) {
                        setAnswer(exercise, {
                          answer: {
                            index: prediction.index,
                            state: prediction.state,
                            answer: 1
                          }
                        })
                      }
                    }}
                  >
                    <CardBody>
                      <CardTitle
                        className=""
                        tag='span'
                      >
                        TRUE
                      </CardTitle>
                    </CardBody>
                  </Card>
                </Col>
                <Col md={4}>
                  <Card
                    className={`bg-transparent ${userAnswer && userAnswer.answer === 0 ? 'border-' + border : 'border-secondary'} shadow-none`}
                    onClick={() => {
                      if (!userAnswer && !readOnly) {
                        setAnswer(exercise, {
                          answer: {
                            index: prediction.index,
                            state: prediction.state,
                            answer: 0
                          }
                        })
                      }
                    }}
                  >
                    <CardBody>
                      <CardTitle
                        tag='span'
                      >
                        FALSE
                      </CardTitle>
                    </CardBody>
                  </Card>
                </Col>
              </Row>
            </Fragment>
          )
        })}
      </Row>
    </Fragment>
  )
}

export { TrueFalse }
