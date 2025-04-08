import { Fragment } from "react"

import {
  UncontrolledPopover,
  PopoverHeader,
  PopoverBody,
  UncontrolledTooltip,
  Row,
  ListGroup,
  ListGroupItem
} from 'reactstrap'

import { Eye } from 'react-feather'
import Select from 'react-select'
import reactStringReplace from 'react-string-replace';
import parse from 'html-react-parser';

import { selectThemeColors } from '@utils'

import '@styles/react/libs/react-select/_react-select.scss'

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
const ChooseCorrectOption = ({
   exercise,
   exerciseUserAnswers,
   userRole,
   readOnly,
   setAnswer
}) => {
  const answerChooseCorrectOption = (exercise, sentenceIndex, position) => {
    return (e) => {
      if (!readOnly) {
        setAnswer(exercise, {
          answer: {
            position,
            sentenceIndex,
            answer: e.value
          }
        })
      }
    }
  }

  return (
    <Fragment>
      <Row style={{
        lineHeight: '30px',
        textAlign: 'justify'
      }}>
        {
          exercise.data.choose_correct_option.sentences.map((sentence, sentenceIndex) => {
            let currentPosition = -1;

            return (
              <p style={{ lineHeight: '40px' }}>
                { parse(
                  sentence.text,
                  {
                    replace: (node) => {
                      if (node.type === 'text' && node.data.includes('$select')) {
                        const elem = reactStringReplace(node.data, "$select", (match, i) => {
                          currentPosition ++

                          const randKey = `choose-correct-option-${exercise.id}-${sentenceIndex}-${currentPosition}`

                          const randOptions = Array.from(sentence.words.find(w => w.position === currentPosition).words).sort(() => Math.random() - 0.5).map(option => ({
                            value: option.word,
                            label: option.word,
                            color: 'red'
                          }))

                          const answers = exerciseUserAnswers ?
                            exerciseUserAnswers.filter(
                              answer => answer.position === currentPosition &&
                                answer.sentenceIndex === sentenceIndex
                            ) : []
                          let lastAnswerValue = null
                          let isDisabled = readOnly
                          let borderColor = '#ededed'

                          if (answers) {
                            if (answers.length > 0) {
                              lastAnswerValue = answers[answers.length-1]
                            }

                            if (answers.length > 2) {
                              isDisabled = true
                            }
                          }

                          const correctAnswer = Array.from(sentence.words.find(w => w.position === currentPosition)?.words).find(w => w.isCurrect || w.isCorrect)

                          if (lastAnswerValue && correctAnswer) {
                            if (correctAnswer.word.trim().toLowerCase() === lastAnswerValue.answer.trim().toLowerCase()) {
                              borderColor = 'green !important;'
                            } else {
                              borderColor = 'red !important;'
                            }
                          }

                          return (
                            <>
                              <Select
                                id={randKey}
                                isClearable={false}
                                isSearchable={false}
                                isDisabled={isDisabled}
                                menuPlacement='auto'
                                className='react-select--inline'
                                classNamePrefix='select'
                                options={randOptions}
                                placeholder={''}
                                value={lastAnswerValue ? randOptions.find((ro) => ro.value === lastAnswerValue.answer) : null}
                                theme={selectThemeColors}
                                styles={{
                                  borderColor: borderColor,
                                  boxShadow: 'none',
                                  menu: styles => ({ ...styles,
                                    width: "max-content",
                                    minWidth: "100%",
                                    borderColor,
                                    boxShadow: 'none',
                                  }),
                                  control: styles => ({
                                    ...styles,
                                    borderColor,
                                    boxShadow: 'none',
                                    "&:hover": {
                                      borderColor,
                                      boxShadow: 'none',
                                    },
                                    "&:focus": {
                                      borderColor,
                                      boxShadow: 'none',
                                    }
                                  })
                                }}

                                //defaultValue={exerciseTypeOptions[0]}
                                onChange={answerChooseCorrectOption(exercise, sentenceIndex, currentPosition)}
                              />
                              {
                                ['schoolAdmin', 'teacher'].includes(userRole) && (
                                  <UncontrolledTooltip placement='top' target={randKey}>
                                    {
                                      sentence?.words[currentPosition]?.words?.find(w => w.isCurrect || w.isCorrect) ?
                                        sentence.words[currentPosition].words.find(w => w.isCurrect || w.isCorrect)?.word : ''
                                    }
                                  </UncontrolledTooltip>
                                )
                              }
                              <span id={`${randKey}-answers`} style={{ marginRight: 10 }}>
                                  <Eye size={14} />
                                </span>
                              {' '}
                              <UncontrolledPopover trigger={"hover"} placement='top' target={`${randKey}-answers`}>
                                <PopoverHeader>Історія відповідей</PopoverHeader>
                                <PopoverBody>
                                  <ListGroup>
                                    {answers && answers.length > 0 && answers.map((answer) => {
                                      const isCorrect = correctAnswer ? correctAnswer.word.trim().toLowerCase() === answer.answer.trim().toLowerCase() : false

                                      if (isCorrect) {
                                        return (
                                          <ListGroupItem color='success'>
                                            {randOptions.find(ro => ro.value === answer.answer)?.label}
                                          </ListGroupItem>
                                        )
                                      } else {
                                        return (
                                          <ListGroupItem color='danger'>
                                            {randOptions.find(ro => ro.value === answer.answer)?.label}
                                          </ListGroupItem>
                                        )
                                      }
                                    })}
                                    {!answers || answers.length < 1 && (<p>Відповідей не додано</p>)}
                                  </ListGroup>

                                </PopoverBody>
                              </UncontrolledPopover>
                            </>
                          );
                        })

                        return <span>{elem.map(el => (<span>{el}</span>))}</span>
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
      </Row>
    </Fragment>
  )
}

export { ChooseCorrectOption }
