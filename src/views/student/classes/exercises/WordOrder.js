import { Fragment, useState } from "react"
import { Badge, Button, Card, CardBody, CardText, Row } from "reactstrap"
import parse from 'html-react-parser'

const WordOrder = ({
    exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength, store, answerFillInGaps, sectionPosition
}) => {
  const [propositions, setPropositions] = useState(exercise.data.word_order.propositions.map((proposition) => {
    return {
      ...proposition,
      wordsRandom: Object.values(proposition.words).sort(() => Math.random() - 0.5)
    }
  }))
  
  return (
    <Fragment>
      {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
        <span className='d-block text-start'>
          <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
        </span>
      )}
      
      {
        propositions.map((proposition, propositionIndex) => {
          // const randKey = `word-order-${exercise.id}-${propositionIndex}`
          // const isOneOptionSetted = wordOrderSelections[exercise.id]
          const myAnswers = store.myAnswers[exercise.id] ? store.myAnswers[exercise.id].filter(ma => ma.propositionIndex === propositionIndex) : []
          const isDisabled = myAnswers.length === 3

          return (
            <div style={{ marginTop: 50 }}>
                {
                  proposition.wordsRandom.map((word, wordPosition) => {
                    return (
                      <Button.Ripple disabled={false} color='flat-dark'>{word}</Button.Ripple>
                    )
                  })
                }
                {/* <Row>
                  <Col sm={11} md={11} lg={11}>
                    <Button outline color='primary' className='mt-1' disabled={isDisabled} onClick={() => {
                      if (!isDisabled && wordOrderSelections[exercise.id]) {
                        const answers = wordOrderSelections[exercise.id].filter((wos) => {
                          return wos.propositionIndex === propositionIndex
                        })

                        setAnswer(exercise, {
                          answer: {
                            propositionIndex,
                            answers
                          }
                        })
                      }
                    }}>
                      Перевірити
                    </Button>
                    <span id={`${randKey}-answers`} style={{ marginLeft: 10, marginTop: 20, position: 'absolute' }}>
                      <Eye size={14} />
                  </span>
                  <UncontrolledPopover trigger={"hover"} placement='top' target={`${randKey}-answers`}>
                    <PopoverHeader>Історія відповідей</PopoverHeader>
                    <PopoverBody>
                      <ListGroup>
                      {myAnswers && myAnswers.length > 0 && myAnswers.map((answer) => {
                        let isCorrect = true

                        answer.answers.forEach((a, ai) => {
                          if (answer.answers.length !== proposition.words.length || a.answer !== proposition.words[ai]) {
                            isCorrect = false 
                          }
                        })

                        if (isCorrect) {
                          return (
                            <ListGroupItem color='success'>
                              {proposition.words.join(' ')}
                            </ListGroupItem>
                          )
                        } else {
                          return (
                            <ListGroupItem color='danger'>
                              {answer.answers.map(a => a.answer).join(' ')}
                            </ListGroupItem>
                          )
                        }
                      })}
                      {!myAnswers || myAnswers.length < 1 && (<p>Відповідей не додано</p>)}
                      </ListGroup>

                    </PopoverBody>
                  </UncontrolledPopover>
                  </Col>
                  
                </Row> */}
                
                  
            </div>
          );

        })
      }
      
      <div className='divider'>
        <div className='divider-text'>
        
        </div>
      </div>
      
    </Fragment>
  )
}

export default WordOrder
