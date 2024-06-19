import React, { useEffect, useState } from 'react'

import '@styles/react/apps/app-users.scss'
import { useNavigate, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { changePosition, getHandbookList } from './store'
import { Button, Card, CardBody, Col, Input, Label, ListGroupItem, Row } from 'reactstrap'
import { ReactSortable } from 'react-sortablejs'

const AdminHandbookList = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const store = useSelector((state) => state.adminHandbookList)

  const [handbookItems, setHandbookItems] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    dispatch(getHandbookList())
  }, [])

  useEffect(() => {
    setHandbookItems(store.data)
  }, [store.data])

  useEffect(() => {
    if (JSON.stringify(store.data) !== JSON.stringify(handbookItems)) {
      const newPositions = [];

      handbookItems.forEach((item, i) => {
        newPositions.push({
          id: item.id,
          position: i
        })
      })
      
      dispatch(changePosition({ positions: newPositions }))
    }
  }, [handbookItems])

  const renderItem = (item) => {
    return (
      <ListGroupItem className='draggable' key={`${item.id}${Date.now()}`}>
        <Link
          to={`/handbook/edit/${item.id}`}
          className='text-truncate text-body'
        >
          <span className='fw-bolder'>{item.title}</span>
        </Link>
      </ListGroupItem>
    )
  }

  return (
    <div className='app-user-list'>
      <Card>
        <CardBody>
          <Col xs={12}>
            <Row>
              <Col xs={10}>
                <Label className='form-label' for='price'>
                  Пошук:
                </Label>
                <Input 
                  id='handbook-search' 
                  onChange={(e) => {
                    dispatch(getHandbookList({
                      q: e.target.value
                    }))
                  }} />
              </Col>
              <Col xs={2}>
                <Button
                  style={{ marginTop: '1.6rem'}}
                  color='primary'
                  onClick={() => navigate('/handbook/create')}
                >Створити</Button>
              </Col>
            </Row>
          </Col>
        </CardBody>
      </Card>

      {
        handbookItems.length > 0 && <ReactSortable
          className='row sortable-row list-group'
          list={handbookItems} 
          tag={'ul'}
          setList={(currentList, sortable, _store) => {
            if (_store.dragging && _store.dragging.props && JSON.stringify(_store.dragging.props.list) !== JSON.stringify(currentList)) {
              setHandbookItems(currentList)
            }
          }}
          animation={500}
          delayOnTouchStart={true}
          delay={2}
        >
          {handbookItems.map(item => renderItem(item))}
        </ReactSortable>
      }
    </div>
  )
}

export default AdminHandbookList
