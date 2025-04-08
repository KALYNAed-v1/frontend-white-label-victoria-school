import { Fragment, useState } from "react"
import { Button, Input, ListGroup, ListGroupItem, PopoverBody, PopoverHeader, Row, UncontrolledPopover, UncontrolledTooltip } from "reactstrap"
import parse from 'html-react-parser'
import { Eye } from "react-feather"
import * as uuid from 'uuid'
import reactStringReplace from 'react-string-replace';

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
const FillInTheGapsFromTheBox = ({
   exercise,
   exerciseUserAnswers,
   userRole,
   readOnly,
   selectedSection,
   setAnswer
}) => {
  const [sentences, setPropositions] = useState(exercise.data.fill_in_gaps_from_box.text.replace(/<br\s*\/?>/mg,"\n").split('\n'))
  const [words, setWords] = useState(Object.values(exercise.data.fill_in_gaps_from_box.words).sort(() => Math.random() - 0.5))

  const [selectedWord, setSelectedWord] = useState(null)

  const [colors, setColors] = useState({})
  const [invalids, setInvalids] = useState({})

  const onWordClick = (word) => {
    return () => {
      if (!readOnly) {
        setSelectedWord(word)

        const newColors = {
          [word.position]: 'info'
        }

        setColors(newColors)
      }
    }
  }

  const onInputClick = (position) => {
    return (e) => {
      e.currentTarget?.blur()

      if (selectedWord && !readOnly) {
        setAnswer(exercise, {
          answer: {
            answer: selectedWord.position,
            position: position
          }
        })

        const newColors = {
          [position]: null
        }

        if (selectedWord.position !== position) {
          newColors[position] = 'danger'
        }

        setColors(newColors)

        setTimeout(() => {
          setColors({})
        }, 1000)
      }

      setSelectedWord(null)
    }
  }

  let currentPosition = -1;

  return (
    <Fragment>
    <div style={{ marginTop: 50 }}>
      {
        words.map((word) => {
          const myAnswers = exerciseUserAnswers || []
          const correctAnswer = myAnswers.find(ma => ma.position === ma.answer && ma.answer === word.position)

          return !correctAnswer ? (
            <Button.Ripple
              className='draggable'
              key={`sort-into-columns-word-${word.position}${uuid.v4()}`}
              disabled={!setAnswer}
              color='flat-dark'
              style={
                selectedWord && selectedWord.position === word.position ? {
                  borderColor: '#00cfe8',
                  boxShadow: '0 2px 4px 0 rgba(0, 207, 232, 0.4)',
                } : {}
              }
              onClick={onWordClick(word)}
            >
              {word.word}
            </Button.Ripple>
          ) : null
        })
      }
    </div>
    <Row style={{
        lineHeight: '30px',
        textAlign: 'justify',
        marginTop: 50
      }}>
        {
          sentences.map((sentence, sentenceIndex) => {
            return (
              <p style={{ lineHeight: '40px' }}>
                { parse(
                  sentence,
                  {
                    replace: (node) => {
                      if (node.type === 'text' && node.data.includes('$select')) {


                        const elem = reactStringReplace(node.data, "$select", (match, i) => {
                          currentPosition ++

                          const randKey = `fill-in-gaps-from-box-${exercise.id}-${sentenceIndex}-${currentPosition}`

                          const myAnswers = exerciseUserAnswers || []
                          const correctAnswer = myAnswers.find(ma => ma.answer === ma.position && ma.position === currentPosition)
                          const answers = myAnswers.filter(answer => answer.position === currentPosition)

                          return (
                            <>
                               <Input
                                  type="text"
                                  className={
                                    !colors[currentPosition] ? 'react-select--inline' : `react-select--inline border-${colors[currentPosition]}`
                                  }
                                  id={randKey}
                                  disabled={readOnly}
                                  valid={correctAnswer}
                                  invalid={invalids[currentPosition]}
                                  value={correctAnswer ? words.find(im => im.position === correctAnswer.position).word : '' }
                                  style={selectedWord ? {
                                    borderColor: '#00cfe8',
                                    boxShadow: '0 2px 4px 0 rgba(0, 207, 232, 0.4)',
                                    width: correctAnswer ? words.find(im => im.position === correctAnswer.position).word.length + 7 + 'ch' : '12ch'
                                  } : {
                                    width: correctAnswer ? words.find(im => im.position === correctAnswer.position).word.length + 7 + 'ch' : '12ch'
                                  }}
                                  onFocus={onInputClick(currentPosition)}
                                />
                              {
                                ['schoolAdmin', 'teacher'].includes(userRole) && (
                                  <UncontrolledTooltip placement='top' target={randKey}>
                                    { words.find(word => parseInt(word.position) === parseInt(currentPosition))?.word }
                                  </UncontrolledTooltip>
                                )
                              }

                              <span id={`${randKey}-answers`} style={{ marginRight: 10 }}>
                                <Eye size={14} />
                              </span>
                              <UncontrolledPopover trigger={"hover"} placement='top' target={`${randKey}-answers`}>
                                <PopoverHeader>Історія відповідей</PopoverHeader>
                                <PopoverBody>
                                  <ListGroup>
                                  { answers?.map((answer) => {
                                    const isCorrect = answer.position === answer.answer

                                    if (isCorrect) {
                                      return (
                                        <ListGroupItem color='success'>
                                          {words.find(ro => ro.position === answer.answer)?.word}
                                        </ListGroupItem>
                                      )
                                    } else {
                                      return (
                                        <ListGroupItem color='danger'>
                                           {words.find(ro => ro.position === answer.answer)?.word}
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

export { FillInTheGapsFromTheBox }
