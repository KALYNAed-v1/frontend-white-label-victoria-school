import { Fragment } from "react"
import { Button, ListGroupItem } from "reactstrap"
import { PlusSquare } from "react-feather"

const Wordlist = ({ exercise }) => {
  return (
    <Fragment>
      {exercise.data.wordlist.propositions.map(item => {
        return (
          <ListGroupItem className='draggable' key={item.index}>
            <div className='d-flex align-items-center'>
              <div>
                <Button outline>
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
    </Fragment>
  )
}

export default Wordlist
