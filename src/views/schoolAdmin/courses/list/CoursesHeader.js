// ** Third Party Components

// ** Reactstrap Imports
import {
  Row,
  Col,
  Button
} from 'reactstrap'

const ProductsHeader = (props) => {
  // ** Props

  return (
    <div className='ecommerce-header'>
      <Row>
        <Col sm='12'>
          <div className='ecommerce-header-items'>
            <div className='view-options d-flex'>
              <Button
                  tag='label'
                  color='primary'
                  onClick={props.openCreateModal}
                >
                  Створити курс
                </Button>
            </div>
          </div>
        </Col>
      </Row>
    </div>
  )
}

export default ProductsHeader
