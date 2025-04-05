import { Fragment } from "react"

const Figma = ({ exercise }) => {
  return (
    <Fragment>
      <iframe width="800" height="450" src={exercise.data.figma.url} allowFullScreen></iframe>
    </Fragment>
  )
}

export { Figma }
