import { Fragment, useState } from "react"
import { Badge, Button, Col, ListGroup, ListGroupItem, PopoverBody, PopoverHeader, Row, UncontrolledPopover } from "reactstrap"
import { ReactSortable } from 'react-sortablejs'
import { Eye, Move } from "react-feather"
import parse from 'html-react-parser'

const SortSentences = ({
  exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength, store, setAnswer, sectionPosition, commentsButton
}) => {
  const [propositions, setPropositions] = useState(JSON.parse(JSON.stringify(exercise.data.sort_sentences.propositions)).sort(() => Math.random() - 0.5))
  const [colors, setColors] = useState({})


  const dragEnd = (currentList, sortable, _store) => {
    if (_store.dragging && _store.dragging.props && JSON.stringify(_store.dragging.props.list) !== JSON.stringify(currentList)) {
      setPropositions(currentList)
    }
  }

  const randKey = `sort-sentences-${exercise.id}`
  const myAnswers = store.myAnswers[exercise.id] ? store.myAnswers[exercise.id] : []
  const isDisabled = myAnswers.length === 3

  const renderContent = () => {
    return isDisabled ? exercise.data.sort_sentences.propositions.map(item => {
      return (
        <ListGroupItem className='draggable mt-1' key={item.index}>
          <div className='d-flex align-items-center'>
            <div>
              <Move size={16} />
            </div>
            <div style={{ marginLeft: 10 }}>
              {item.text}
            </div>
          </div>
        </ListGroupItem>
      )
    }) : propositions.map(item => {
      return (
        <ListGroupItem className={`draggable mt-1 ${colors[item.index] ? `border-${colors[item.index]}` : ''}`} key={item.index}>
          <div className='d-flex align-items-center'>
            <div>
              <Move size={16} />
            </div>
            <div style={{ marginLeft: 10 }}>
              {item.text}
            </div>
          </div>
        </ListGroupItem>
      )
    })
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
        !isDisabled ? (
          <ReactSortable
            tag='ul'
            className='list-group'
            list={isDisabled ? exercise.data.sort_sentences.propositions : propositions}
            setList={dragEnd}
            disabled={isDisabled}
            onStart={() => {
              setColors({})
            }}
          >
            { renderContent() }
          </ReactSortable>
        ) : renderContent()
      }

        <Row>
          <Col sm={11} md={11} lg={11}>
            <Button
              outline
              color='primary'
              className='mt-1'
              disabled={isDisabled}
              onClick={() => {
                if (!isDisabled) {
                  const newColors = {}

                  propositions.forEach((proposition, wordPosition) => {
                    newColors[proposition.index] = proposition.index === wordPosition ? 'success' : 'danger'
                  })

                  setColors(newColors)

                  setAnswer(exercise, {
                    answer: propositions.map((proposition, wordPosition) => {
                      return {
                        answer: wordPosition,
                        correctPosition: proposition.index
                      }
                    })
                  })
                }
              }}
            >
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

                  answer.forEach((a, ai) => {
                    if (a.answer !== a.correctPosition) {
                      isCorrect = false 
                    }
                  })

                  if (isCorrect) {
                    return (
                      <ListGroupItem color='success'>
                        {
                          answer.map((a, i) => {
                            const proposition = exercise.data.sort_sentences.propositions.find(p => p.index === a.answer)

                            return proposition ? (
                              <p>{i+1}. {proposition.text}</p>
                            ) : null
                            
                          })
                        }
                      </ListGroupItem>
                    )
                  } else {
                    return (
                      <ListGroupItem color='danger'>
                        {
                          answer.map((a, i) => {

                            
                            const proposition = exercise.data.sort_sentences.propositions.find(p => p.index === a.answer)
                            console.log(proposition)
                            return proposition ? (
                              <p>{i}. {proposition.text}</p>
                            ) : null
                            
                          })
                        }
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

        <div className='divider'>
        <div className='divider-text'>
        
        </div>
      </div>
    </Fragment>
  )
}

export default SortSentences
