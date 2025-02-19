import { Fragment, useState } from "react"
import { Badge, Button, Card, CardBody, CardText, Col, ListGroup, ListGroupItem, PopoverBody, PopoverHeader, Row, UncontrolledPopover } from "reactstrap"
import parse from 'html-react-parser'
import { ReactSortable } from 'react-sortablejs'
import { Eye } from "react-feather"

const WordOrder = ({
    exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength, store, setAnswer, sectionPosition, commentsButton
}) => {
  const [propositions, setPropositions] = useState(exercise.data.word_order.propositions.map((proposition) => {
    return {
      ...proposition,
      wordsRandom: Object.values(proposition.words).sort(() => Math.random() - 0.5)
    }
  }))

  const dragEnd = (propositionIndex, list) => {
    setPropositions(JSON.parse(JSON.stringify(propositions)).map((proposition, i) => {
      if (propositionIndex === i) {
        proposition.wordsRandom = list
      }

      return proposition
    }))
  }
  
  return (
    <Fragment>
      { commentsButton ? commentsButton : null }
      {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
        <span className='d-block text-start'>
          <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
        </span>
      )}
      {
        propositions.map((proposition, propositionIndex) => {
          const randKey = `word-order-${exercise.id}-${propositionIndex}`
          const myAnswers = store.myAnswers[exercise.id] ? store.myAnswers[exercise.id].filter(ma => ma.propositionIndex === propositionIndex) : []
          const isDisabled = myAnswers.length === 3

          return (
            <div style={{ marginTop: 50 }}>
              <ReactSortable
                disabled={isDisabled}
                className='sortable-row' 
                list={isDisabled ? proposition.words : proposition.wordsRandom} 
                setList={(currentList, sortable, store) => {
                  if (store.dragging && store.dragging.props && JSON.stringify(store.dragging.props.list) !== JSON.stringify(currentList)) {
                    const errorSort = currentList.find(cl => typeof cl === 'object')

                    if (!errorSort) {
                      dragEnd(propositionIndex, currentList)
                    }
                  }
                }}
                animation={500}
                delayOnTouchStart={true}
                delay={2}
              >
                {
                  isDisabled ? proposition.words.map((word, wordPosition) => {
                    return (
                      <Button.Ripple
                        className='draggable' 
                        key={`${word}${wordPosition}${Date.now()}`} 
                        disabled={false} 
                        color='flat-dark'
                      >
                        {word}
                      </Button.Ripple>
                    )
                  }) : proposition.wordsRandom.map((word, wordPosition) => {
                    return (
                      <Button.Ripple
                        className='draggable' 
                        key={`${word}${wordPosition}${Date.now()}`} 
                        disabled={false} 
                        color='flat-dark'
                      >
                        {word}
                      </Button.Ripple>
                    )
                  })
                }
              </ReactSortable>
              
              <Row>
                <Col sm={11} md={11} lg={11}>
                  <Button outline color='primary' className='mt-1' disabled={isDisabled} onClick={() => {
                    if (!isDisabled) {
                      setAnswer(exercise, {
                        answer: {
                          propositionIndex,
                          answers: proposition.wordsRandom.map((word, wordPosition) => {
                            return {
                              answer: word,
                              wordPosition,
                              propositionIndex
                            }
                          })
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
              </Row>  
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
