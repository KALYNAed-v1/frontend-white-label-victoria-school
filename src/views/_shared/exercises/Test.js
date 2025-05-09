import { Fragment } from "react"
import { Input, Label, Row } from "reactstrap";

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
const Test = ({
  exercise,
  exerciseUserAnswers,
  userRole,
  readOnly,
  selectedSection,
  setAnswer
}) => {
  const answerTest = (exercise, questionIndex, answerIndex, isMultiple) => {
    return (e) => {
      if (readOnly) {
        return
      }

      if (e.target.checked) {
        setAnswer(exercise, {
          isMultiple,
          answer: {
            questionIndex,
            answer: answerIndex
          }
        })
      }
    }
  }

  return (
    <Fragment>
      {
        exercise.data.test.map(question => {
          const isMultipleAnswers = question.answers.filter(qaf => qaf.isCorrect).length > 1;

          if (!isMultipleAnswers) {
            return (
              <Fragment>
                  <span className='d-block text-start mt-2'>
                    <h5>{question.index+1}. {question.text}</h5>
                  </span>
                {
                  question.answers.map((qa) => {
                    let elem = null
                    let myAnswer = exerciseUserAnswers?.find(ma => ma.questionIndex === question.index && ma.answer === qa.index) || null
                    const isQuestionAnswerExist = exerciseUserAnswers?.find(ma => ma.questionIndex === question.index) || false

                    const isCorrect = myAnswer && qa.isCorrect
                    let color = ''

                    if (myAnswer) {
                      color = isCorrect ? 'form-check-success' : 'form-check-danger'
                    }

                    elem = (
                      <div className={`form-check ${color}`}>
                        <Input
                          type='radio'
                          value={qa.index}
                          onChange={answerTest(exercise, question.index, qa.index, isMultipleAnswers)}
                          disabled={isQuestionAnswerExist || readOnly}
                          checked={!!myAnswer}
                        />
                        <Label className='form-check-label'>
                          {
                            ['schoolAdmin', 'teacher'].includes(userRole) && qa.isCorrect ? (
                              <font color="green">{qa.answer}</font>
                            ) : (
                              qa.answer
                            )
                          }
                        </Label>
                      </div>
                    )

                    return (
                      <Row className='mt-1 d-block text-start'>
                        { elem }
                      </Row>
                    )
                  })
                }
              </Fragment>
            )
          } else {
            return (
              <Fragment>
                  <span className='d-block text-start mt-2'>
                    <h5>{question.index+1}. {question.text}</h5>
                  </span>
                {
                  question.answers.map((qa) => {
                    let elem = null
                    let myAnswer = exerciseUserAnswers?.find(ma => ma.questionIndex === question.index && (Array.isArray(ma.answer) ? ma.answer.includes(qa.index) : ma.answer === qa.index)) || null
                    const isQuestionAnswerExist = exerciseUserAnswers?.find(ma => ma.questionIndex === question.index) || false
                    const correctAnswersCount = question.answers.filter(it => it.isCorrect).length

                    const isCorrect = myAnswer && qa.isCorrect
                    let color = ''
                    let disabled = false

                    if (myAnswer || (isQuestionAnswerExist && Array.isArray(isQuestionAnswerExist.answer) && isQuestionAnswerExist.answer.length >= correctAnswersCount)) {
                      color = isCorrect ? 'form-check-success' : 'form-check-danger'
                    }

                    elem = (
                      <div className={`form-check form-check-inline ${color}`}>
                        <Input
                          type='checkbox'
                          value={qa.index}
                          onChange={answerTest(exercise, question.index, qa.index, isMultipleAnswers)}
                          disabled={(isQuestionAnswerExist && Array.isArray(isQuestionAnswerExist.answer) && isQuestionAnswerExist.answer.length >= correctAnswersCount) || isCorrect || readOnly}
                          checked={!!myAnswer}
                        />
                        {
                          ['schoolAdmin', 'teacher'].includes(userRole) && qa.isCorrect ? (
                            <font color="green">{qa.answer}</font>
                          ) : (
                            qa.answer
                          )
                        }
                      </div>
                    )

                    return (
                      <Row className='mt-1 d-block text-start'>
                        { elem }
                      </Row>
                    )
                  })
                }
              </Fragment>
            )
          }
        })
      }
    </Fragment>
  )
}

export { Test }
