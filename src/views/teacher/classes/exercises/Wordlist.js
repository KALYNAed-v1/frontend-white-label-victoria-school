import { Fragment } from "react"
import { Button, ListGroupItem } from "reactstrap"
import { PlusSquare } from "react-feather"

const Wordlist = ({
    exercise, addToVocabulary
}) => {
  const handleAddToVocabulary = (item) => {
    return () => {
      addToVocabulary(item.word, item.translation)
    }
  }

  return (
    <Fragment>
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
