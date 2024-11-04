import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, CardBody, Col, CardTitle, Row } from 'reactstrap'

const ProductCards = props => {
  const navigate = useNavigate()

  const { items } = props
  const [courses, setCourses] = useState(items)

  useEffect(() => {
    setCourses(items)
  }, [items])

  const renderProducts = () => {
    if (courses && courses.length) {
      return courses.map((item) => {
        return (
          <Col md='2' className='draggable' key={`${item.id}${Date.now()}`}>
            <Card className={`draggable-cards`}>
              <img
                className='img-fluid card-img-top' 
                onClick={() => navigate(`/courses/${item.id}`)} 
                src={item.cover.originalUrl} alt='Card cap'
                style={{
                  objectFit: 'cover' 
                }}
                key={Date.now()}
                
              />
              <CardBody>
                <CardTitle onClick={() => navigate(`/courses/${item.id}`)} tag='h6'>{item.name}</CardTitle>
              </CardBody>
            </Card>
          </Col>
        )
      })
    }
  }

  return (
    <Row className='mt-2 match-height'>
      {renderProducts()}
    </Row>
  )
}

export default ProductCards
