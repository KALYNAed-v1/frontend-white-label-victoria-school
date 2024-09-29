import { Fragment } from "react"
import { Badge, Button, ListGroupItem } from "reactstrap"
import { PlusSquare } from "react-feather"
import parse from 'html-react-parser'

const Wordlist = ({
    exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength, store, setAnswer, sectionPosition, addToVocabulary
}) => {
  const handleAddToVocabulary = (item) => {
    return () => {
      addToVocabulary(item.word, item.translation)
    }
  }

  return (
    <Fragment>
      {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
        <span className='d-block text-start'>
          <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
        </span>
      )}
      
      {exercise.data.wordlist.propositions.map(item => {
        return (
          <ListGroupItem className='draggable' key={item.index}>
            <div className='d-flex align-items-center'>
              <div>
                <Button outline onClick={handleAddToVocabulary(item)}>
                  <PlusSquare size={20} />
                </Button>
              </div>
              <div style={{ marginLeft: 10 }}>
                <h5 className='mt-0'>{item.word}</h5>
                {item.translation}
              </div>
            </div>
          </ListGroupItem>
        )
      })}

      <div className='divider'>
        <div className='divider-text'>
        
        </div>
      </div>
    </Fragment>
  )
}

export default Wordlist
