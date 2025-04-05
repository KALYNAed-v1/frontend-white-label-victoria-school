import { Fragment } from "react"

const Pdf = ({ exercise }) => {
  return (
    <Fragment>
      <iframe src={exercise.data.pdf.url} width="640" height="640" allow="autoplay"></iframe>
    </Fragment>
  )
}

export { Pdf }
