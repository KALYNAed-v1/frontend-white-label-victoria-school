import { Fragment, useState } from "react"
import { Button, Card, CardBody, CardText, Col, Input, ListGroup, ListGroupItem, PopoverBody, PopoverHeader, Row, UncontrolledPopover } from "reactstrap"
import { Eye } from "react-feather"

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
const LabelThePictures = ({
  exercise,
  exerciseUserAnswers,
  userRole,
  readOnly,
  selectedSection,
  setAnswer
}) => {
  const [images, setImages] = useState(exercise.data.label_the_pictures.images)
  const [words, setWords] = useState(Object.values(exercise.data.label_the_pictures.words).sort(() => Math.random() - 0.5))
  const [selectedWord, setSelectedWord] = useState(null)
  const [invalids, setInvalids] = useState({})

  const onWordClick = (word) => {
    return () => {
      if (!readOnly) {
        setSelectedWord(word)
      }
    }
  }

  const onImageInputClick = (image) => {
    return (e) => {
      e.currentTarget?.blur()

      if (selectedWord && !readOnly) {
        setAnswer(exercise, {
          answer: {
            wordIndex: selectedWord.index,
            imageIndex: image.index
          }
        })

        if (selectedWord.index !== image.index) {
          setInvalids({
            ...invalids,
            [image.index]: true
          })

          setTimeout(() => {
            setInvalids({
              ...invalids,
              [image.index]: false
            })
          }, 1000)
        }
      }

      setSelectedWord(null)
    }
  }
  
  return (
    <Fragment>
      <div style={{ marginTop: 50 }}>
        {
          words.map((word) => {
            const myAnswers = exerciseUserAnswers?.filter(ma => ma.wordIndex === word.index) || []
            const correctAnswer = myAnswers.find(ma => ma.wordIndex === ma.imageIndex)

            return !correctAnswer ? (
              <Button.Ripple
                className='draggable' 
                key={`label-the-pictures-word-${word.index}${Date.now()}`} 
                disabled={readOnly}
                color='flat-dark'
                onClick={onWordClick(word)}
              >
                {word.text}
              </Button.Ripple>
            ) : null
          })
        }
      </div>

      <Row style={{ marginTop: 50 }}>
        {
          images.map((image) => {
            const randKey = `label-the-picture-${exercise.id}-${image.index}`
            const myAnswers = exerciseUserAnswers?.filter(ma => ma.imageIndex === image.index) || []
            const correctAnswer = myAnswers.find(ma => ma.wordIndex === ma.imageIndex)

            return (
              <Col sm={4} md='4' lg='4'>
                <Card className='text-center mb-3'>
                  <CardBody>
                    <img height={'300'} style={{ maxHeight: '300px', height: '200px' }} className='img-fluid my-2' src={image.image.url} loading="lazy" alt='Card cap' />
                    <CardText>
                      <Input
                        type="text"
                        disabled={readOnly}
                        valid={correctAnswer}
                        invalid={invalids[image.index]}
                        value={correctAnswer ? images.find(im => im.index === correctAnswer.imageIndex)?.text : '' }
                        style={selectedWord ? {
                          borderColor: '#00cfe8',
                          boxShadow: '0 2px 4px 0 rgba(0, 207, 232, 0.4)'
                        } : {}}
                        onFocus={onImageInputClick(image)}
                      />

                      <span id={`${randKey}-answers`} style={{ marginLeft: 10, marginTop: 20, position: 'absolute' }}>
                        <Eye size={14} />
                      </span>

                      <UncontrolledPopover trigger={"hover"} placement='top' target={`${randKey}-answers`}>
                        <PopoverHeader>Історія відповідей</PopoverHeader>
                        <PopoverBody>
                          <ListGroup>
                          {myAnswers?.map((answer) => {
                            let isCorrect = answer.imageIndex === answer.wordIndex

                            if (isCorrect) {
                              return (
                                <ListGroupItem color='success'>
                                  {words.find(w => w.index === answer.wordIndex)?.text}
                                </ListGroupItem>
                              )
                            } else {
                              return (
                                <ListGroupItem color='danger'>
                                  {words.find(w => w.index === answer.wordIndex)?.text}
                                </ListGroupItem>
                              )
                            }
                          })}
                          {!myAnswers || myAnswers.length < 1 && (<p>Відповідей не додано</p>)}
                          </ListGroup>

                        </PopoverBody>
                      </UncontrolledPopover>
                    </CardText>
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

export { LabelThePictures }
