import { Fragment } from "react"
import ReactPlayer from 'react-player'

const Video = ({ exercise }) => {
  return (
    <Fragment>
      {exercise.data.video.url.includes('https://drive.google.com/') ? (
        <iframe src={exercise.data.video.url} width={'100%'} height="480"></iframe>
      ) : (
        <ReactPlayer controls={true} url={exercise.data.video.url} width={'100%'} />
      )}
    </Fragment>
  )
}

export { Video }
