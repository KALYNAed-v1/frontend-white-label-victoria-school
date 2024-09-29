import { Fragment, useState } from "react"
import { Button, Col, ListGroupItem, Row } from "reactstrap"
import { ReactSortable } from 'react-sortablejs'
import { Move } from "react-feather"

const SortSentences = ({ exercise }) => {
  const [propositions, setPropositions] = useState(JSON.parse(JSON.stringify(exercise.data.sort_sentences.propositions)).sort(() => Math.random() - 0.5))

  const dragEnd = (currentList, sortable, _store) => {
    if (_store.dragging && _store.dragging.props && JSON.stringify(_store.dragging.props.list) !== JSON.stringify(currentList)) {
      setPropositions(currentList)
    }
  }

  return (
    <Fragment>
      <ReactSortable tag='ul' className='list-group' list={propositions} setList={dragEnd}>
          {propositions.map(item => {
            return (
              <ListGroupItem className='draggable' key={item.index}>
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
          })}
        </ReactSortable>

        <Row>
          <Col sm={11} md={11} lg={11}>
            <Button outline color='primary' className='mt-1' disabled={false} onClick={() => {}}>
              Перевірити
            </Button>
          </Col>
        </Row>  
    </Fragment>
  )
}

export default SortSentences
