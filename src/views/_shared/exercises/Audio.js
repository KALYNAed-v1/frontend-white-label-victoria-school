import { Fragment } from "react"
import { Row, CardBody } from "reactstrap";
import ReactPlayer from 'react-player'

import CardAction from '@components/card-actions'
import parse from 'html-react-parser'

/*
  exercise={exercise}
  exerciseNativeIndex={exerciseNativeIndex}
  exerciseSettings={exerciseSettings}
  exerciseUserAnswers={store.userAnswers[exercise.id]}
  exerciseLessonSectionIndex={exerciseLessonSectionIndex}
  userRole={user.role}
  readOnly={false}
  setAnswer={setAnswer}
  addToVocabulary={addToVocabulary}
*/
const Audio = ({
   exercise, userRole, exerciseSettings
}) => {
  const isScriptVisible = ['schoolAdmin', 'teacher'].includes(userRole) || (
    ['student'].includes(userRole) &&
    exerciseSettings?.find(ls => ls.key === 'audioScriptVisible' && parseInt(ls.value) === 1) &&
    exercise.data.audio.script &&
    exercise.data.audio.script.trim() !== '' &&
    exercise.data.audio.script.trim() !== '<p></p>'
  )

  return (
    <Fragment>
      {
        exercise.data.audio.type === 'google_drive' && (
          <iframe src={exercise.data.audio.url} width="100%" allow="autoplay"></iframe>
        )
      }

      {
        ['file', 'link'].includes(exercise.data.audio.type) || !exercise.data.audio.type ? (
          <ReactPlayer
            url={exercise.data.audio.url}
            controls={true}
            muted={false}
            config={{
              file: {
                //forceSafariHLS: true,
                forceAudio: true,
                attributes: { controlsList: 'nodownload' }
              }
            }}
            height={50}
            width={'100%'}
            style={{
              marginBottom: '15px'
            }}
            onError={e => console.log('onError', e)}
          />
        ) : null
      }

      {
        isScriptVisible && (
          <Row>
            <CardAction title={'Аудіо скрипт'} actions='collapse' className={`draggable-cards`}>
              <CardBody className='pt-0'>
                {exercise.data.audio.script && parse(exercise.data.audio.script)}
              </CardBody>
            </CardAction>
          </Row>
        )
      }
    </Fragment>
  )
}

export { Audio }
