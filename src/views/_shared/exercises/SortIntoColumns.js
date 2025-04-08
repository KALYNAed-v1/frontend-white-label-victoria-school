import { Fragment, useState } from "react"
import { Button, Card, CardBody, CardTitle, Col, ListGroup, ListGroupItem, PopoverBody, PopoverHeader, Row, UncontrolledPopover } from "reactstrap"
import { Eye } from "react-feather"
import * as uuid from 'uuid'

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
const SortIntoColumns = ({
   exercise,
   exerciseUserAnswers,
   userRole,
   readOnly,
   selectedSection,
   setAnswer
}) => {
  const [propositions, setPropositions] = useState(exercise.data.sort_into_columns.propositions)
  const [words, setWords] = useState(Object.values(exercise.data.sort_into_columns.words).sort(() => Math.random() - 0.5))
  const [selectedWord, setSelectedWord] = useState(null)
  const [colors, setColors] = useState({})

  const onWordClick = (word) => {
    return () => {
      if (readOnly) {
        return
      }

      setSelectedWord(word)

      const newColors = {}

      exercise.data.sort_into_columns.propositions.map(p => {
        newColors[p.index] = parseInt(p.index) === parseInt(word.propositionIndex) && ['schoolAdmin', 'teacher'].includes(userRole) ? 'success' : 'info'
      })

      setColors(newColors)
    }
  }

  const onColumClick = (proposition) => {
    return (e) => {
      if (readOnly) {
        return;
      }

      if (selectedWord) {
        setAnswer(exercise, {
          answer: {
            wordIndex: selectedWord.index,
            propositionIndex: proposition.index,
            wordPropositionIndex: selectedWord.propositionIndex
          }
        })

        const newColors = {}

        exercise.data.sort_into_columns.propositions.map(p => {
          newColors[p.index] = null
        })

        if (proposition.index !== selectedWord.propositionIndex) {
          newColors[proposition.index] = 'danger'
        }

        setColors(newColors)

        setTimeout(() => {
          setColors({})
        }, 1000)
      }

      setSelectedWord(null)
    }
  }

  return (
    <Fragment>
      <div style={{ marginTop: 50 }}>
        {
          words.map((word) => {
            const myAnswers = exerciseUserAnswers?.filter(ma => ma.wordIndex === word.index && ma.propositionIndex === word.propositionIndex) || []
            const correctAnswer = myAnswers.find(ma => ma.propositionIndex === ma.wordPropositionIndex)

            return !correctAnswer ? (
              <Button.Ripple
                className='draggable' 
                key={`sort-into-columns-word-${word.index}${uuid.v4()}`} 
                disabled={readOnly}
                color='flat-dark'
                onClick={onWordClick(word)}
              >
                {word.word}
              </Button.Ripple>
            ) : null
          })
        }
      </div>

      <Row style={{ marginTop: 50 }}>
        {
          propositions.map((proposition) => {
            const randKey = `sort-into-columns-p-${exercise.id}-${uuid.v4()}`
            const myAnswers = exerciseUserAnswers?.filter(ma => ma.propositionIndex === proposition.index) || []
            const correctAnswers = myAnswers.filter(ma => ma.wordPropositionIndex === ma.propositionIndex)

            return (
              <Col md='6' xl='4'>
                <Card
                  className={`bg-transparent border-${!colors[proposition.index] ? 'secondary' : colors[proposition.index]} shadow-none`}
                  onClick={onColumClick(proposition)}
                >
                  <CardBody>
                    <CardTitle tag='h4'>
                      {proposition.name}
                    </CardTitle>
                    <ListGroup flush>
                      {
                        correctAnswers
                          .map((ca) => {
                            const word = words.find(w => w.propositionIndex === ca.propositionIndex && ca.wordIndex === w.index)

                            return word ? <ListGroupItem>{word.word}</ListGroupItem> : null
                          })
                      }
                    </ListGroup>

                    <span id={`${randKey}-answers`} style={{ marginLeft: 10, marginTop: 20, position: 'absolute' }}>
                      <Eye size={14} />
                    </span>
                    <UncontrolledPopover trigger={"hover"} placement='top' target={`${randKey}-answers`}>
                      <PopoverHeader>Історія відповідей</PopoverHeader>
                      <PopoverBody>
                        <ListGroup>
                        {myAnswers?.map((answer) => {
                          let isCorrect = answer.propositionIndex === answer.wordPropositionIndex
                          const word = words.find(w => w.index === answer.wordIndex && w.propositionIndex === answer.propositionIndex)

                          if (!word) {
                            return null
                          }

                          if (isCorrect) {
                            return (
                              <ListGroupItem color='success'>
                                {word.word}
                              </ListGroupItem>
                            )
                          } else {
                            return (
                              <ListGroupItem color='danger'>
                                {word.word}
                              </ListGroupItem>
                            )
                          }
                        })}
                        {!myAnswers || myAnswers.length < 1 && (<p>Відповідей не додано</p>)}
                        </ListGroup>

                      </PopoverBody>
                    </UncontrolledPopover>
                  </CardBody>
                </Card>
              </Col>
            )
          })
        }
      </Row>
    </Fragment>
  )
}

export { SortIntoColumns }
