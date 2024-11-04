// ** React Imports
import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ReactSortable } from 'react-sortablejs'

// ** Third Party Components

// ** Reactstrap Imports
import { Card, CardBody, CardText, Col, CardTitle, CardLink, Row } from 'reactstrap'

const ProductCards = props => {
  const navigate = useNavigate()
  // ** Props
  const {
    items,
    deleteCourse
    //activeView
  } = props

  const [courses, setCourses] = useState(items)

  useEffect(() => {
    setCourses(items)
  }, [items])

  useEffect(() => {
    if (JSON.stringify(items) !== JSON.stringify(courses)) {
      const newPositions = [];

      courses.forEach((item, i) => {
        newPositions.push({
          id: item.id,
          position: i
        })
      })
      props.changePosition(newPositions)
    }
  }, [courses])

  // ** Renders products
  const renderProducts = () => {
    if (courses && courses.length) {
      return (

          <ReactSortable
            className='row sortable-row' 
            list={courses} 
            setList={(currentList, sortable, store) => {
              if (store.dragging && store.dragging.props && JSON.stringify(store.dragging.props.list) !== JSON.stringify(currentList)) {
                setCourses(currentList)
              }
            }}
            animation={500}
            delayOnTouchStart={true}
            delay={2}
          >
            {
              courses.map((item) => {
                return (
                  <Col md='2' className='draggable' key={`${item.id}${Date.now()}`}>
                    <Card className={`draggable-cards`}>
                      <img
                        className='img-fluid card-img-top' 
                        onClick={() => navigate(`/courses/${item.id}`)} 
                        src={item.cover.originalUrl} alt='Card cap'
                        style={{
                          //maxHeight: '325px', height: '325px'
                          objectFit: 'cover' 
                        }}
                        key={Date.now()}
                        
                      />
                      <CardBody>
                        <CardTitle onClick={() => navigate(`/courses/${item.id}`)} tag='h6'>{item.name}</CardTitle>
                        {/* <hr/>
                        <CardLink href='/' onClick={(e) => {
                          e.preventDefault()
                          navigate(`/courses/${item.id}`) 
                        }}>
                          Перейти
                        </CardLink> */}
                        {/* <CardLink href='/' onClick={e => {
                          e.preventDefault()
                          deleteCourse(item.id)
                        }}>
                          Видалити
                        </CardLink> */}
                      </CardBody>
                    </Card>
                  </Col>
                )
              })
            }
          </ReactSortable>
      )
      
      
    }
  }

  return (
    <Row className='mt-2 match-height'>
      {renderProducts()}
    </Row>
  )
}

export default ProductCards
