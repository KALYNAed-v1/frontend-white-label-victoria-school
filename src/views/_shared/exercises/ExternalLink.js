import { Fragment } from "react"
import { Button, Row } from "reactstrap";

const ExternalLink = ({ exercise }) => {
  return (
    <Fragment>
      <Row>
        <Button color='primary' outline href={exercise.data.external_link.url} target="_blank">
          Перейти за посиланням
        </Button>
      </Row>
    </Fragment>
  )
}

export { ExternalLink }
