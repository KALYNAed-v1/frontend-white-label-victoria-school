// ** React Imports
import { Link, useNavigate } from 'react-router-dom'

// ** Third Party Components

// ** Reactstrap Imports
import { Card, CardBody, CardText, Col, CardTitle, CardLink, Row } from 'reactstrap'

const ProductCards = props => {
  const navigate = useNavigate()
  // ** Props
  const { items } = props

  // ** Renders products
  const renderProducts = () => {
    if (items && items.length) {
      return items.map((item) => {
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
  }

  return (
    <Row className='mt-2 match-height'>
      {renderProducts()}
    </Row>
  )
}

export default ProductCards
