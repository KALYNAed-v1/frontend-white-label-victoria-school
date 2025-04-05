import { Fragment } from "react"

const Streamable = ({ exercise }) => {
  return (
    <Fragment>
      <iframe width="768" height="432" src={exercise.data.streamable.url} frameBorder="0" scrolling="no" allowFullScreen></iframe>
    </Fragment>
  )
}

export { Streamable }
