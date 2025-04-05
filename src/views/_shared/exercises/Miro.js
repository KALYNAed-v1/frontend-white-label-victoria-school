import { Fragment } from "react"
import { Row } from 'reactstrap'

const Miro = ({ exercise }) => {
  return (
    <Fragment>
      <Row>
        <iframe width="768" height="432" src={exercise.data.miro_integration.url} frameBorder="0" scrolling="no" allowFullScreen></iframe>
      </Row>
    </Fragment>
  )
}

export { Miro }
