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

  let currentPosition = -1;

  return (
    <Fragment>
      <div style={{ marginTop: 50 }}>
        {
          words.map((word) => {
            
            const correctAnswer = false

            return !correctAnswer ? (
              <Button.Ripple
                className='draggable' 
                key={`sort-into-columns-word-${word.position}${uuid.v4()}`} 
                disabled={false} 
                color='flat-dark'
                style={
                  selectedWord && selectedWord.position === word.position ? {
                    borderColor: '#00cfe8',
                    boxShadow: '0 2px 4px 0 rgba(0, 207, 232, 0.4)',
                  } : {}
                }
                // onClick={onWordClick(word)}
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
                            const correctAnswer = false
                            const randKey = `fill-in-gaps-from-box-${exercise.id}-${sentenceIndex}-${currentPosition}`

                            
                            return (
                              <>
                                 <Input
                                    id={randKey}
                                    type="text"
                                    className={
                                      !colors[currentPosition] ? 'react-select--inline' : `react-select--inline border-${colors[currentPosition]}`
                                    }
                                    disabled={false}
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
                                    // onFocus={onInputClick(currentPosition)}
                                  />
                                  <UncontrolledTooltip placement='top' target={randKey}>
                                  {
                                    words.find(im => im.position === currentPosition)?.word
                                  }
                                  </UncontrolledTooltip>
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

export default FillInTheGapsFromTheBox
