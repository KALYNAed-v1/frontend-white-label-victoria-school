import { Fragment, useState } from "react"
import { Badge, Button, Card, CardBody, CardText, Col, Input, ListGroup, ListGroupItem, PopoverBody, PopoverHeader, Row, UncontrolledPopover } from "reactstrap"
import parse from 'html-react-parser'
import { Eye } from "react-feather"

const LabelThePictures = ({
    exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength, store, setAnswer, sectionPosition, commentsButton
}) => {
  const [images, setImages] = useState(exercise.data.label_the_pictures.images)
  const [words, setWords] = useState(Object.values(exercise.data.label_the_pictures.words).sort(() => Math.random() - 0.5))
  const [selectedWord, setSelectedWord] = useState(null)
  const [invalids, setInvalids] = useState({})

  const onWordClick = (word) => {
    return () => {
      setSelectedWord(word)
    }
  }

  const onImageInputClick = (image) => {
    return (e) => {
      e.currentTarget?.blur()

      if (selectedWord) {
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
          }, 2000)
        }
      }

      setSelectedWord(null)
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

      <div style={{ marginTop: 50 }}>
        {
          words.map((word) => {
            const myAnswers = store.myAnswers[exercise.id] ? store.myAnswers[exercise.id].filter(ma => ma.wordIndex === word.index) : []
            const correctAnswer = myAnswers.find(ma => ma.wordIndex === ma.imageIndex)

            return !correctAnswer ? (
              <Button.Ripple
                className='draggable' 
                key={`label-the-pictures-word-${word.index}${Date.now()}`} 
                disabled={false} 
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
            const randKey = `student-label-the-picture-${exercise.id}-${image.index}`
            const myAnswers = store.myAnswers[exercise.id] ? store.myAnswers[exercise.id].filter(ma => ma.imageIndex === image.index) : []
            const correctAnswer = myAnswers.find(ma => ma.wordIndex === ma.imageIndex)

            return (
              <Col sm={4} md='4' lg='4'>
                <Card className='text-center mb-3'>
                  <CardBody>
                    <img height={'300'} style={{ maxHeight: '300px', height: '200px' }} className='img-fluid my-2' src={image.image.url} alt='Card cap' />
                    <CardText>
                      <Input
                        type="text"
                        disabled={false}
                        valid={correctAnswer}
                        invalid={invalids[image.index]}
                        value={correctAnswer ? images.find(im => im.index === correctAnswer.imageIndex).text : '' }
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
                          {myAnswers && myAnswers.length > 0 && myAnswers.map((answer) => {
                            let isCorrect = answer.imageIndex === answer.wordIndex

                            if (isCorrect) {
                              return (
                                <ListGroupItem color='success'>
                                  {words.find(w => w.index === answer.wordIndex).text}
                                </ListGroupItem>
                              )
                            } else {
                              return (
                                <ListGroupItem color='danger'>
                                  {words.find(w => w.index === answer.wordIndex).text}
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
      
      <div className='divider'>
        <div className='divider-text'>
        
        </div>
      </div>
      
    </Fragment>
  )
}

export default LabelThePictures
