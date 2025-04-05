import { Fragment } from "react"

const Wordwall = ({ exercise }) => {
  return (
    <Fragment>
      <iframe src={exercise.data.wordwall_integration.url} width={'100%'} height="480" frameborder="0" allowfullscreen></iframe>
    </Fragment>
  )
}

export { Wordwall }
