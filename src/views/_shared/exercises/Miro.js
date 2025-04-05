import { Fragment } from "react"

const Miro = ({ exercise }) => {
  return (
    <Fragment>
      <iframe width="768" height="432" src={exercise.data.miro_integration.url} frameBorder="0" scrolling="no" allowFullScreen></iframe>
    </Fragment>
  )
}

export { Miro }
