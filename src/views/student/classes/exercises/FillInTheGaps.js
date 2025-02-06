import { Fragment, useState } from "react";
import { Badge, Input, ListGroup, ListGroupItem, PopoverBody, PopoverHeader, Row, UncontrolledPopover } from "reactstrap";
import parse from 'html-react-parser'
import reactStringReplace from 'react-string-replace';
import { Eye } from "react-feather";


const FillInTheGaps = ({
    exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength, store, answerFillInGaps, sectionPosition, commentsButton
}) => {
  const [widths, setWidths] = useState(exercise.data.fill_in_gaps.sentences.map((sentence, sentenceIndex) => {
    let sentenceWidths = []

    for (let i = 0; i < sentence.text.split('$input').length; i++) {
      const answers = store.myAnswers[exercise.id] ? store.myAnswers[exercise.id].filter(answer => answer.position === i && answer.sentenceIndex === sentenceIndex) : []
      let lastAnswerValue = null
      let isDisabled = false
      let valid = undefined
      let invalid = undefined

      if (answers) {
        if (answers.length > 0) {
          lastAnswerValue = answers[answers.length-1]
        }

        if (answers.length > 2) {
          isDisabled = true
        }
      }

      const correctAnswer = sentence.words.find(sw => sw.position === i)

      if (lastAnswerValue) {
        if (correctAnswer && (correctAnswer.words[0].toLowerCase().trim() === '' || correctAnswer.words[0].toLowerCase().trim() === ' ')) {
          valid = undefined
          invalid = undefined
        } else {
          let cleanCorrectAnswer = correctAnswer ? correctAnswer.words[0].toLowerCase().replace('  ', ' ').trim().toLowerCase().replace('`', "'") : ''
          let cleanLastAnswer = lastAnswerValue.answer.toLowerCase().replace('  ', ' ').trim().toLowerCase().replace('`', "'")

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

          if (cleanLastAnswer === cleanCorrectAnswer) {
            valid = true
          } else {
            invalid = true
          }
        }

        correctAnswer ? correctAnswer.words[0] : ''

        if (isDisabled) {
          if (correctAnswer) {
            if (correctAnswer.words[0].length > 15) {
              sentenceWidths[i] = correctAnswer.words[0].length + 4
            } else {
              sentenceWidths[i] = 17
            }
          } else {
            sentenceWidths[i] = 15
          }
        } else {
          if (lastAnswerValue.answer.length > 15) {
            sentenceWidths[i] = lastAnswerValue.answer.length + 4
          } else {
            sentenceWidths[i] = 17
          }
        }
      } else {
        sentenceWidths[i] = 15
      }
    }

    return sentenceWidths
  }))

  console.log(widths)

  const onInputChange = (sentenceIndex, position) => {
    return (e) => {

      setWidths(JSON.parse(JSON.stringify(widths)).map((width, si) => {
        if (si === sentenceIndex) {
          width[position] = e.target.value.length > 15 ? e.target.value.length + 2 : 17
        }

        return width;
      }))
    }
  }


  return (
    <Fragment>
      { commentsButton ? commentsButton : null }
      {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
        <span className='d-block text-start'>
          <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
        </span>
      )}
      
      <div style={{
        //lineHeight: '30px',
        //textAlign: 'justify'
      }}>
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
                          
                          const randKey = `student-fill-in-gaps-${exercise.id}-${sentenceIndex}-${currentPosition}`
                    
                          const answers = store.myAnswers[exercise.id] ? store.myAnswers[exercise.id].filter(answer => answer.position === currentPosition && answer.sentenceIndex === sentenceIndex) : []
                          let lastAnswerValue = null
                          let isDisabled = false
                          let valid = undefined
                          let invalid = undefined
                    
                          if (answers) {
                            if (answers.length > 0) {
                              lastAnswerValue = answers[answers.length-1]
                            }
                    
                            if (answers.length > 2) {
                              isDisabled = true
                            }
                          }
                    
                          const correctAnswer = sentence.words.find(sw => sw.position === currentPosition)
                    
                          if (lastAnswerValue) {
                            if (correctAnswer.words[0].toLowerCase().trim() === '' || correctAnswer.words[0].toLowerCase().trim() === ' ') {
                              valid = undefined
                              invalid = undefined
                            } else {
                              let cleanCorrectAnswer = correctAnswer.words[0].toLowerCase().replace('  ', ' ').trim().toLowerCase().replace('`', "'")
                              let cleanLastAnswer = lastAnswerValue.answer.toLowerCase().replace('  ', ' ').trim().toLowerCase().replace('`', "'")
                    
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
                    
                              if (cleanLastAnswer === cleanCorrectAnswer) {
                                valid = true
                              } else {
                                invalid = true
                              }
                            }
                          }

                          let inputWidth = 17

                          if (isDisabled) {
                            inputWidth = correctAnswer && correctAnswer.words[0].length > 15 ? correctAnswer.words[0].length + 4 +'ch' : 17 + 'ch'
                          } else {
                            if (widths[sentenceIndex]) {
                              inputWidth = widths[sentenceIndex][currentPosition] + 'ch'
                            } else {
                              inputWidth = '17ch'
                            }
                          }
                    
                          return (
                            <>
                              {
                                isDisabled ? (
                                  <Input
                                    type='text'
                                    //size={'lg'}
                                    className="disable-translate"
                                    valid={true}
                                    invalid={false}
                                    disabled={isDisabled}
                                    value={correctAnswer ? correctAnswer.words[0] : ''}
                                    style={{
                                      width: correctAnswer && correctAnswer.words[0].length > 15 ? correctAnswer.words[0].length + 4 +'ch' : 17 + 'ch',
                                      display: 'inline-block',
                                      marginLeft: 8,
                                      marginRight: 8,
                                      textAlign: 'center',
                                      //width: `${lastAnswerValue ? lastAnswerValue.answer.length + 'ch' : '100px' }`
                                    }}
                                    id={randKey}
                                    onBlur={answerFillInGaps(exercise, sentenceIndex, currentPosition)}
                                  />
                                ) : (
                                  <Input
                                    type='text'
                                    //size={'sm'}
                                    valid={valid}
                                    invalid={invalid}
                                    isDisabled={isDisabled}
                                    className="disable-translate"
                                    defaultValue={lastAnswerValue ? lastAnswerValue.answer : ''}
                                    style={{
                                      width: widths[sentenceIndex] ? widths[sentenceIndex][currentPosition] +'ch' : '15ch',
                                      display: 'inline-block',
                                      textAlign: 'center',
                                      marginLeft: 8,
                                      marginRight: 8,
                                      //width: `${lastAnswerValue ? lastAnswerValue.answer.length + 'ch' : '100px' }`
                                    }}
                                    id={randKey}
                                    onChange={onInputChange(sentenceIndex, currentPosition)}
                                    onBlur={answerFillInGaps(exercise, sentenceIndex, currentPosition)}
                                  />
                                )
                              }
                              
                              <span id={`${randKey}-answers`}>
                                <Eye size={14} />
                              </span>{' '}
                              <UncontrolledPopover trigger={"hover"} placement='top' target={`${randKey}-answers`}>
                                <PopoverHeader>Історія відповідей</PopoverHeader>
                                <PopoverBody>
                                  <ListGroup>
                                  {answers && answers.length > 0 && answers.map((answer) => {
                                    let cleanCorrectAnswer = correctAnswer.words[0].toLowerCase().replace('  ', ' ').trim().toLowerCase().replace('`', "'")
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
                                  {!answers || answers.length < 1 && (<p>Відповідей не додано</p>)}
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
      </div>
        
      <div className='divider'>
        <div className='divider-text'></div>
      </div>
      
    </Fragment>
  )
}

export default FillInTheGaps
