import { Fragment, useState } from "react"
import { Badge, Button, Card, CardBody, CardText, CardTitle, Col, Input, ListGroup, ListGroupItem, PopoverBody, PopoverHeader, Row, UncontrolledPopover, UncontrolledTooltip } from "reactstrap"
import parse from 'html-react-parser'
import { Eye } from "react-feather"
import Select from 'react-select'
import * as uuid from 'uuid'
import reactStringReplace from 'react-string-replace';

import '@styles/react/libs/react-select/_react-select.scss'
import { selectThemeColors } from '@utils'

const FillInTheGapsFromTheBox = ({
    exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength, store, answerFillInGapsFromBox, sectionPosition
}) => {
  const [sentences, setPropositions] = useState(exercise.data.fill_in_gaps_from_box.text.replace(/<br\s*\/?>/mg,"\n").split('\n'))
  const [words, setWords] = useState(Object.values(exercise.data.fill_in_gaps_from_box.words).sort(() => Math.random() - 0.5))

  const [selectedWord, setSelectedWord] = useState(null)

  const [colors, setColors] = useState({})
  const [invalids, setInvalids] = useState({})

  const onWordClick = (word) => {
    return () => {
      setSelectedWord(word)

      const newColors = {
        [word.position]: 'info'
      }

      setColors(newColors)
    }
  }

  const onInputClick = (position) => {
    return (e) => {
      if (!answerFillInGapsFromBox) {
        return;
      }

      e.currentTarget?.blur()

      if (selectedWord) {
        answerFillInGapsFromBox(exercise, {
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
        }, 2000)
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
            const myAnswers = store.userAnswers[exercise.id] ? store.userAnswers[exercise.id] : []
            const correctAnswer = myAnswers.find(ma => ma.position === ma.answer && ma.answer === word.position)

            return !correctAnswer ? (
              <Button.Ripple
                className='draggable' 
                key={`sort-into-columns-word-${word.position}${uuid.v4()}`} 
                disabled={!answerFillInGapsFromBox} 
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
                            
                            console.log(words, sentence, currentPosition)

                            const myAnswers = store.userAnswers[exercise.id] ? store.userAnswers[exercise.id] : []
                            const correctAnswer = myAnswers.find(ma => ma.answer === ma.position && ma.position === currentPosition)
                            const answers = myAnswers.filter(answer => answer.position === currentPosition)
                      
                            return (
                              <>
                                 <Input
                                    type="text"
                                    className={
                                      !colors[currentPosition] ? 'react-select--inline' : `react-select--inline border-${colors[currentPosition]}`
                                    }
                                    disabled={!answerFillInGapsFromBox}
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
                                    id={randKey}
                                  />
                                <UncontrolledTooltip placement='top' target={randKey}>
                                  { words.find(word => parseInt(word.position) === parseInt(currentPosition))?.word }
                                </UncontrolledTooltip>
                                <span id={`${randKey}-answers`} style={{ marginRight: 10 }}>
                                  <Eye size={14} />
                                </span>
                                <UncontrolledPopover trigger={"hover"} placement='top' target={`${randKey}-answers`}>
                                  <PopoverHeader>Історія відповідей</PopoverHeader>
                                  <PopoverBody>
                                    <ListGroup>
                                    {answers && answers.length > 0 && answers.map((answer) => {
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
        
        <div className='divider'>
          <div className='divider-text'>
          
          </div>
        </div>
      
    </Fragment>
  )
}

export default FillInTheGapsFromTheBox
