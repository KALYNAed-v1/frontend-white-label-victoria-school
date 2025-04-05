import { Fragment } from "react"

const LearningApps = ({ exercise }) => {
  return (
    <Fragment>
      <iframe src={exercise.data.learningapps_integration.url} style={{border:'0px', width:'100%', height:'500px'}} allowfullscreen="true" webkitallowfullscreen="true" mozallowfullscreen="true"></iframe>
    </Fragment>
  )
}

export { LearningApps }
