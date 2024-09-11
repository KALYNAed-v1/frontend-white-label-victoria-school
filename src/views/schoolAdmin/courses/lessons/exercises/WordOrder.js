import { Fragment, useState } from "react"
import { Button, Col, Row } from "reactstrap"
import { ReactSortable } from 'react-sortablejs'


const WordOrder = ({
    exercise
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
      {
        propositions.map((proposition, propositionIndex) => {
          return (
            <div style={{ marginTop: 50 }}>
              <ReactSortable
                disabled={false}
                className='sortable-row' 
                list={proposition.wordsRandom} 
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
                  proposition.wordsRandom.map((word, wordPosition) => {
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
                  <Button outline color='primary' className='mt-1' disabled={false} onClick={() => {
                    // if (!isDisabled && setAnswer) {
                    //   setAnswer(exercise, {
                    //     answer: {
                    //       propositionIndex,
                    //       answers: proposition.wordsRandom.map((word, wordPosition) => {
                    //         return {
                    //           answer: word,
                    //           wordPosition,
                    //           propositionIndex
                    //         }
                    //       })
                    //     }
                    //   })
                    // }
                  }}>
                    Перевірити
                  </Button>
                  
                </Col>
              </Row>  
            </div>
          );

        })
      }
      
    </Fragment>
  )
}

export default WordOrder
