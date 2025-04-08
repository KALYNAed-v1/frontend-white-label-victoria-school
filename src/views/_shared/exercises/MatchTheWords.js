import { Fragment, useEffect, useState } from "react"
import { Card, CardBody, CardTitle, Col, Row } from "reactstrap"
import LineTo from 'react-lineto';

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
const MatchTheWords = ({
   exercise,
   exerciseUserAnswers,
   exerciseNativeIndex,
   userRole,
   readOnly,
   selectedSection,
   setAnswer
}) => {
  const [initialLeftWords, setInitialLeftWords] = useState(exercise.data.match_the_words.map((word) => ({ index: word.index,  word: word.words.left })))
  const [initialRightWords, setInitialRightWords] = useState(exercise.data.match_the_words_random_right)
  const correctAnswers = exerciseUserAnswers?.filter((answer) => answer.left.index === answer.right.index) || []

  const [selectedMatchTheWord, setSelectedMatchTheWord] = useState(null)
  const [colors, setColors] = useState({})

  useEffect(() => {
    setInitialLeftWords(exercise.data.match_the_words.map((word) => ({ index: word.index,  word: word.words.left })))
    setInitialRightWords(exercise.data.match_the_words_random_right)
  }, [exerciseUserAnswers, selectedSection])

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
      if (readOnly) {
        return
      }

      if (!selectedMatchTheWord) {
        const newColors = {}

        setSelectedMatchTheWord({
          index, type, word
        })

        newColors[`${type}-${index}`] = 'info'

        if (['schoolAdmin', 'teacher'].includes(userRole)) {
          newColors[`${type === 'left' ? 'right' : 'left'}-${index}`] = 'success'
        }

        setColors(newColors)

      } else {
        if (type !== selectedMatchTheWord.type) {
          if (selectedMatchTheWord.index !== index) {
            const newColors = {}
            newColors[`${type}-${index}`] = 'danger'
            setColors(newColors)

            setTimeout(() => {
              setColors({})
            }, 1000)
          }

          if (setAnswer) {
            setAnswer(exercise, {
              answer: {
                left: selectedMatchTheWord.type === 'left' ? selectedMatchTheWord : { index, type, word },
                right: selectedMatchTheWord.type === 'right' ? selectedMatchTheWord : { index, type, word },
              }
            })
          }

          setSelectedMatchTheWord(null)
        } else {
          const newColors = {}
          setSelectedMatchTheWord({
            index, type, word
          })

          newColors[`${type}-${index}`] = 'info'

          if (['schoolAdmin', 'teacher'].includes(userRole)) {
            newColors[`${type === 'left' ? 'right' : 'left'}-${index}`] = 'success'
          }

          setColors(newColors)
        }
      }
    }
  }

  return (
    <Fragment>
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
    </Fragment>
  )
}

export { MatchTheWords }
