import { Fragment, useState } from "react"
import { Badge, Button, Card, CardBody, CardText, CardTitle, Col, Input, ListGroup, ListGroupItem, PopoverBody, PopoverHeader, Row, UncontrolledPopover } from "reactstrap"
import parse from 'html-react-parser'
import { Eye } from "react-feather"
import * as uuid from 'uuid'
import LineTo, { SteppedLineTo } from 'react-lineto';

const MatchTheWords = ({
    exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength, store, setAnswer, sectionPosition, commentsButton
}) => {
  const [initialLeftWords] = useState(exercise.data.match_the_words.map((word) => ({ index: word.index,  word: word.words.left })))
  const [initialRightWords] = useState(exercise.data.match_the_words_random_right)
  const correctAnswers = store.myAnswers[exercise.id] ? store.myAnswers[exercise.id].filter((answer) => answer.left.index === answer.right.index) : []

  const [selectedMatchTheWord, setSelectedMatchTheWord] = useState(null)
  const [colors, setColors] = useState({})

  const leftWords = initialLeftWords.filter(lw => {
    const isCorrect = correctAnswers.find(ca => ca.left.index === lw.index)

    return !isCorrect
  })

  const rightWords = initialRightWords.filter(lw => {
    const isCorrect = correctAnswers.find(ca => ca.right.index === lw.index)

    return !isCorrect
  })

  const answerMatchTheWords = (exercise, index) => {
    return (type, word) => {
      if (!selectedMatchTheWord) {
        const newColors = {}

        setSelectedMatchTheWord({
          index, type, word
        })

        newColors[`${type}-${index}`] = 'info'
        setColors(newColors)

      } else {
        if (type !== selectedMatchTheWord.type) {
          if (selectedMatchTheWord.index !== index) {
            const newColors = {}
            newColors[`${type}-${index}`] = 'danger'
            setColors(newColors)

            setTimeout(() => {
              setColors({})
            }, 1200)
          }

          setAnswer(exercise, {
            answer: {
              left: selectedMatchTheWord.type === 'left' ? selectedMatchTheWord : { index, type, word },
              right: selectedMatchTheWord.type === 'right' ? selectedMatchTheWord : { index, type, word },
            }
          })

          setSelectedMatchTheWord(null)
        } else {
          const newColors = {}
          setSelectedMatchTheWord({
            index, type, word
          })
          newColors[`${type}-${index}`] = 'danger'
          setColors(newColors)
        }
      }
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

      <Row>
        {correctAnswers.map((answer, i) => {
          let activeLeftColor = 'success'
          let activeRightColor = 'success'

          return (
            <Fragment>
              <Col md={12} className='row' style={{alignItems: 'center'}}>
                <Col md='6' xl='6'>
                  <Card className={`bg-transparent border-${activeLeftColor} shadow-none match-the-words-${exerciseNativeIndex}-${answer.left.index}-left`}>
                    <CardBody>
                      <CardTitle tag='h6'>{answer.left.word.word}</CardTitle>
                    </CardBody>
                  </Card>
                </Col>
                <Col md='6' xl='6'>
                  <Card className={`bg-transparent border-${activeRightColor} shadow-none match-the-words-${exerciseNativeIndex}-${answer.right.index}-right`}>
                    <CardBody>
                      <CardTitle tag='h6'>{answer.right.word.word}</CardTitle>
                    </CardBody>
                  </Card>
                </Col>
                <LineTo fromAnchor="right" delay="0"
                borderColor='#28c76f'
                    toAnchor="left"
                    block="true"
                    orientation="h" from={`match-the-words-${exerciseNativeIndex}-${answer.left.index}-left`} to={`match-the-words-${exerciseNativeIndex}-${answer.right.index}-right`} />
              </Col>
            </Fragment>
          )
        })}
        {leftWords.map((word, i) => {
          const onClickLeft = answerMatchTheWords(exercise, word.index)
          const onClickRight = answerMatchTheWords(exercise, rightWords[i].index)

          return (
            <Fragment>
              <Col md={12} className='row' style={{alignItems: 'center'}}>
                <Col md='6' xl='6'>
                  <Card className={`bg-transparent border-${!colors[`left-${word.index}`] ? 'secondary' : colors[`left-${word.index}`]} shadow-none match-the-words-${exerciseNativeIndex}-${word.index}-left`}>
                    <CardBody
                      onClick={() => {
                        onClickLeft('left', word)
                      }}
                    >
                      <CardTitle tag='h6'>{word.word}</CardTitle>
                    </CardBody>
                  </Card>
                </Col>
                <Col md='6' xl='6'>
                  <Card 
                    className={`bg-transparent border-${!colors[`right-${rightWords[i].index}`] ? 'secondary' : colors[`right-${rightWords[i].index}`]} shadow-none match-the-words-${exerciseNativeIndex}-${word.index}-right`}>
                    <CardBody
                      onClick={() => {
                        onClickRight('right', rightWords[i])
                      }}
                    >
                      <CardTitle tag='h6'>{rightWords[i].word}</CardTitle>
                    </CardBody>
                  </Card>
                </Col>
              </Col>
            </Fragment>
          )
        })}
      </Row>
      
      <div className='divider'>
        <div className='divider-text'>
        
        </div>
      </div>
      
    </Fragment>
  )
}

export default MatchTheWords
