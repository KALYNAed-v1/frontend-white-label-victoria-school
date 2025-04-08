import { Fragment, useEffect, useState } from "react";
import { Input, ListGroup, ListGroupItem, PopoverBody, PopoverHeader, UncontrolledPopover, UncontrolledTooltip } from "reactstrap";
import parse from 'html-react-parser'
import reactStringReplace from 'react-string-replace'
import { Eye } from "react-feather"

const parseInputs = (exercise, exerciseUserAnswers) => {
  return exercise.data.fill_in_gaps.sentences.map((sentence, sentenceIndex) => {
    let sentenceInput = []

    for (let i = 0; i < sentence.text.split('$input').length; i++) {
      sentenceInput[i] = {
        value: '',
        lastAnswerValue: null,
        isDisabled: false,
        valid: undefined,
        invalid: undefined,
        correctAnswer: null,
        answers: exerciseUserAnswers ?
          exerciseUserAnswers.filter(
            answer => answer.position === i && answer.sentenceIndex === sentenceIndex
          ) : []
      }

      if (sentenceInput[i].answers) {
        if (sentenceInput[i].answers.length > 0) {
          sentenceInput[i].lastAnswerValue = sentenceInput[i].answers[sentenceInput[i].answers.length-1]
          sentenceInput[i].value = sentenceInput[i].answers[sentenceInput[i].answers.length-1].answer
        }

        if (sentenceInput[i].answers.length > 2) {
          sentenceInput[i].isDisabled = true
        }
      }

      sentenceInput[i].correctAnswer = sentence.words.find(sw => sw.position === i)

      if (sentenceInput[i].lastAnswerValue) {

        if (sentenceInput[i].correctAnswer && (sentenceInput[i].correctAnswer.words[0].toLowerCase().trim() === '' || sentenceInput[i].correctAnswer.words[0].toLowerCase().trim() === ' ')) {
          sentenceInput[i].valid = undefined
          sentenceInput[i].invalid = undefined
        } else {
          let cleanCorrectAnswer = sentenceInput[i].correctAnswer ? sentenceInput[i].correctAnswer.words[0].toLowerCase().replace('  ', ' ').trim().toLowerCase().replace('`', "'") : ''
          let cleanLastAnswer = sentenceInput[i].lastAnswerValue.answer.toLowerCase().replace('  ', ' ').trim().toLowerCase().replace('`', "'")

          if (cleanCorrectAnswer[cleanCorrectAnswer.length - 1] === ".") {
            cleanCorrectAnswer = cleanCorrectAnswer.slice(0, -1).trim();
          }

          if (cleanLastAnswer[cleanLastAnswer.length - 1] === ".") {
            cleanLastAnswer = cleanLastAnswer.slice(0, -1).trim();
          }

          if (cleanCorrectAnswer[cleanCorrectAnswer.length - 1] === "?") {
            cleanCorrectAnswer = cleanCorrectAnswer.slice(0, -1).trim();
          }

          if (cleanLastAnswer[cleanLastAnswer.length - 1] === "?") {
            cleanLastAnswer = cleanLastAnswer.slice(0, -1).trim();
          }

          if (cleanCorrectAnswer[cleanCorrectAnswer.length - 1] === "!") {
            cleanCorrectAnswer = cleanCorrectAnswer.slice(0, -1).trim();
          }

          if (cleanLastAnswer[cleanLastAnswer.length - 1] === "!") {
            cleanLastAnswer = cleanLastAnswer.slice(0, -1).trim();
          }

          if (cleanLastAnswer === cleanCorrectAnswer) {
            sentenceInput[i].valid = true
            sentenceInput[i].isDisabled = true
          } else {
            sentenceInput[i].invalid = true
          }
        }

        if (sentenceInput[i].isDisabled) {
          if (sentenceInput[i].correctAnswer) {
            if (sentenceInput[i].correctAnswer.words[0].length > 15) {
              sentenceInput[i].width = sentenceInput[i].correctAnswer.words[0].length + 4
            } else {
              sentenceInput[i].width = 17
            }
          } else {
            sentenceInput[i].width = 17
          }
        } else {
          if (sentenceInput[i].lastAnswerValue.answer.length > 15) {
            sentenceInput[i].width = sentenceInput[i].lastAnswerValue.answer.length + 4
          } else {
            sentenceInput[i].width = 17
          }
        }
      } else {
        sentenceInput[i].width = 17
      }
    }

    return sentenceInput
  })
}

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
  selectedSection
*/
const FillInTheGaps = ({
   exercise,
   exerciseUserAnswers,
   userRole,
   readOnly,
   selectedSection,
   setAnswer
}) => {
  const [inputs, setInputs] = useState(parseInputs(exercise, exerciseUserAnswers))

  useEffect(() => {
    setInputs(parseInputs(exercise, exerciseUserAnswers))
  }, [exerciseUserAnswers, selectedSection])

  const answerFillInGaps = (exercise, sentenceIndex, position) => {
    return (e) => {
      if (e.target.value !== '' && !readOnly) {
        setAnswer(exercise, {
          answer: {
            position,
            sentenceIndex,
            answer: e.target.value
          }
        })
      }
    }
  }

  const onInputChange = (sentenceIndex, position) => {
    return (e) => {
      if (!readOnly) {
        setInputs(JSON.parse(JSON.stringify(inputs)).map((input, si) => {
          if (si === sentenceIndex) {
            input[position].width = e.target.value.length > 15 ? e.target.value.length + 2 : 17
            input[position].value = e.target.value
          }

          return input;
        }))
      }
    }
  }

  return (
    <Fragment>
      {
        exercise.data.fill_in_gaps.sentences.map((sentence, sentenceIndex) => {
          let currentPosition = -1;

          return (
            <p style={{ lineHeight: '40px' }}>
              { parse(
                sentence.text,
                {
                  replace: (node) => {
                    if (node.type === 'text' && node.data.includes('$input')) {
                      const elem = reactStringReplace(node.data, "$input", (match, i) => {
                        currentPosition ++

                        const randKey = `teacher-fill-in-gaps-${exercise.id}-${sentenceIndex}-${currentPosition}`
                        const input = inputs[sentenceIndex][currentPosition]

                        return (
                          <>
                            {
                              input.isDisabled ? (
                                <Input
                                  type='text'
                                  //size={'lg'}
                                  className="disable-translate"
                                  valid={true}
                                  invalid={false}
                                  disabled={input.isDisabled || readOnly}
                                  value={input.correctAnswer ? input.correctAnswer.words[0] : ''}
                                  style={{
                                    width: input.width + 'ch',
                                    display: 'inline-block',
                                    marginLeft: 8,
                                    marginRight: 8,
                                    textAlign: 'center',
                                  }}
                                  id={randKey}
                                  onBlur={answerFillInGaps(exercise, sentenceIndex, currentPosition)}
                                />
                              ) : (
                                <Input
                                  type='text'
                                  //size={'sm'}
                                  valid={input.valid}
                                  invalid={input.invalid}
                                  isDisabled={input.isDisabled || readOnly}
                                  className="disable-translate"
                                  value={input.value}
                                  style={{
                                    width: input.width + 'ch',
                                    display: 'inline-block',
                                    textAlign: 'center',
                                    marginLeft: 8,
                                    marginRight: 8
                                  }}
                                  id={randKey}
                                  onChange={onInputChange(sentenceIndex, currentPosition)}
                                  onBlur={answerFillInGaps(exercise, sentenceIndex, currentPosition)}
                                />
                              )
                            }

                            {
                              ['schoolAdmin', 'teacher'].includes(userRole) && (
                                <UncontrolledTooltip placement='top' target={randKey}>
                                  { input?.correctAnswer?.words[0] || '' }
                                </UncontrolledTooltip>
                              )
                            }

                            <span id={`${randKey}-answers`}>
                              <Eye size={14} />
                            </span>{' '}
                            <UncontrolledPopover trigger={"hover"} placement='top' target={`${randKey}-answers`}>
                              <PopoverHeader>Історія відповідей</PopoverHeader>
                              <PopoverBody>
                                <ListGroup>
                                {input.answers && input.answers.length > 0 && input.answers.map((answer) => {
                                  let cleanCorrectAnswer = input.correctAnswer.words[0].toLowerCase().replace('  ', ' ').trim().toLowerCase().replace('`', "'")
                                  let cleanLastAnswer = answer.answer.toLowerCase().replace('  ', ' ').trim().toLowerCase().replace('`', "'")

                                  if (cleanCorrectAnswer[cleanCorrectAnswer.length-1] === ".") {
                                    cleanCorrectAnswer = cleanCorrectAnswer.slice(0,-1).trim();
                                  }

                                  if (cleanLastAnswer[cleanLastAnswer.length-1] === ".") {
                                    cleanLastAnswer = cleanLastAnswer.slice(0,-1).trim();
                                  }

                                  if (cleanCorrectAnswer[cleanCorrectAnswer.length-1] === "?") {
                                    cleanCorrectAnswer = cleanCorrectAnswer.slice(0,-1).trim();
                                  }

                                  if (cleanLastAnswer[cleanLastAnswer.length-1] === "?") {
                                    cleanLastAnswer = cleanLastAnswer.slice(0,-1).trim();
                                  }

                                  if (cleanCorrectAnswer[cleanCorrectAnswer.length-1] === "!") {
                                    cleanCorrectAnswer = cleanCorrectAnswer.slice(0,-1).trim();
                                  }

                                  if (cleanLastAnswer[cleanLastAnswer.length-1] === "!") {
                                    cleanLastAnswer = cleanLastAnswer.slice(0,-1).trim();
                                  }

                                  const isCorrect = cleanLastAnswer === cleanCorrectAnswer


                                  if (isCorrect) {
                                    return (
                                      <ListGroupItem color='success'>
                                        {answer.answer}
                                      </ListGroupItem>
                                    )
                                  } else {
                                    return (
                                      <ListGroupItem color='danger'>
                                        {answer.answer}
                                      </ListGroupItem>
                                    )
                                  }
                                })}
                                {!input.answers || input.answers.length < 1 && (<p>Відповідей не додано</p>)}
                                </ListGroup>

                              </PopoverBody>
                            </UncontrolledPopover>
                          </>
                        );
                      })

                      return <span style={{lineHeight: '60px'}}>{elem.map(el => (<span>{el}</span>))}</span>
                    }

                    return node
                  }
                }
                )
              }
            </p>
          )
        })
      }
    </Fragment>
  )
}

export { FillInTheGaps }
