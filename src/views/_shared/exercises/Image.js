import { Fragment } from "react"
import { Row } from "reactstrap";
import { LazyLoadImage } from 'react-lazy-load-image-component';

const Image = ({ exercise }) => {
  return (
    <Fragment>
      <Row>
        <LazyLoadImage
          src={ exercise.data.image.url }
          visibleByDefault={true}
        />
      </Row>
    </Fragment>
  )
}

export { Image }
