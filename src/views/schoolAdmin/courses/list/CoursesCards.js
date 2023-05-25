// ** React Imports
import { Link, useNavigate } from 'react-router-dom'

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

  // ** Renders products
  const renderProducts = () => {
    if (items.length) {
      return (
        <Row>
          {
            items.map((item) => {
              return (
                <Col md='3'>
                  <Card>
                    <img
                      className='img-fluid card-img-top' 
                      onClick={() => navigate(`/courses/${item.id}`)} 
                      src={item.cover.originalUrl} alt='Card cap'
                      style={{ maxHeight: '325px', height: '325px' }}
                    />
                    <CardBody>
                      <CardTitle onClick={() => navigate(`/courses/${item.id}`)} tag='h6'>{item.name}</CardTitle>
                      <hr/>
                      <CardLink href='/' onClick={(e) => {
                        e.preventDefault()
                        navigate(`/courses/${item.id}`) 
                      }}>
                        Перейти
                      </CardLink>
                      <CardLink href='/' onClick={e => {
                        e.preventDefault()
                        deleteCourse(item.id)
                      }}>
                        Видалити
                      </CardLink>
                    </CardBody>
                  </Card>
                </Col>
              )
            })
          }
        </Row>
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
