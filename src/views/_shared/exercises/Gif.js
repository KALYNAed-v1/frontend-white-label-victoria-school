import { Fragment } from "react"
import { Row } from "reactstrap";
import { LazyLoadImage } from "react-lazy-load-image-component";

const Gif = ({ exercise }) => {
  return (
    <Fragment>
      <Row>
        <LazyLoadImage
          src={ exercise.data.gif.url }
          visibleByDefault={true}
        />
      </Row>
    </Fragment>
  )
}

export { Gif }
