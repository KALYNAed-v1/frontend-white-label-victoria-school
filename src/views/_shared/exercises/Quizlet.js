import { Fragment } from "react"

const Quizlet = ({ exercise }) => {
  return (
    <Fragment>
      <iframe src={exercise.data.quizlet_integration.url} width={'100%'} height="500" scrolling="no" frameborder="0" allowfullscreen></iframe>
    </Fragment>
  )
}

export { Quizlet }
