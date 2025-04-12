import { Fragment, useEffect, useState } from "react"
import { Alert, Button, Col, Row } from "reactstrap"
import parse from 'html-react-parser'

import { AudioRecorder, useAudioRecorder } from 'react-audio-voice-recorder';

import useApi from '@src/api'

function base64ToBlob(base64String, contentType = '') {
  const byteCharacters = atob(base64String);
  const byteArrays = [];

  for (let i = 0; i < byteCharacters.length; i++) {
      byteArrays.push(byteCharacters.charCodeAt(i));
  }

  const byteArray = new Uint8Array(byteArrays);
  return new Blob([byteArray], { type: contentType });
}

function blobToBase64(blob) {
  return new Promise((resolve, _) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.readAsDataURL(blob);
  });
}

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
const VoiceRecording = ({
  exercise,
  exerciseUserAnswers,
  userRole,
  readOnly,
  selectedSection,
  setAnswer,
  classId
}) => {
  const recorderControls = useAudioRecorder(
    {
      noiseSuppression: true,
      echoCancellation: true,

    },
    (err) => console.table(err) // onNotAllowedOrFound
  )
  const [audioFile, setAudioFile] = useState(null)
  const [isLoading, setLoading] = useState(false)

  const myAnswer = exerciseUserAnswers || null

  useEffect(() => {
    if (!recorderControls.recordingBlob) return;
    setAudioFile(recorderControls.recordingBlob)
  }, [recorderControls.recordingBlob])

  const onRecordingComplete = (fileBlob) => {
    setAudioFile(recorderControls.recordingBlob)
  }

  const renderRecorder = () => {
    if (['schoolAdmin', 'teacher'].includes(userRole)) {
      return renderAnswerNotRecorded()
    }

    return audioFile && !recorderControls.isPaused && !recorderControls.isRecording ? (
      <Fragment>
        <Col xs={12}>
          <div className="d-flex align-items-center justify-content-center text-center">
            <audio src={URL.createObjectURL(audioFile)} controls={true} />
          </div>
        </Col>
        <Col xs={12}>
          <div className="d-flex align-items-center justify-content-center text-center">
            <Button style={{ marginRight: 10 }} outline color='primary' disabled={isLoading || readOnly} className='mt-1' onClick={async () => {
              setLoading(true)
              const fileBase64 = await blobToBase64(audioFile)

              const { data } = await useApi.studentClassUploadVoiceRecording(classId, {
                exerciseId: exercise.id,
                data: fileBase64
              })

              setAnswer(exercise, {
                answer: data.data.url
              })

              setAudioFile(null)
              setLoading(false)
            }}>
              Зберегти
            </Button>
            <Button outline color='primary' className='mt-1' disabled={isLoading || readOnly} onClick={() => {
              recorderControls.stopRecording()
              setAudioFile(null)
              recorderControls.startRecording()
            }}>
              Перезаписати
            </Button>
          </div>
        </Col>

      </Fragment>

    ) : (
      <div className="d-flex align-items-center justify-content-center text-center">
        <AudioRecorder
          onRecordingComplete={onRecordingComplete}
          downloadOnSavePress={false}
          recorderControls={recorderControls}
          showVisualizer={true}
        />
      </div>
    )
  }

  const renderPlayer = () => {
    return (
      <div className="d-flex align-items-center justify-content-center text-center">
        <audio
          src={
            myAnswer.includes('data:audio') ?
              URL.createObjectURL(base64ToBlob(myAnswer.split(',')[1], 'data:audio/webm;codecs=opus;')) :
              myAnswer
          }
          controls={true} />
      </div>
    )
  }

  const renderAnswerNotRecorded = () => {
    return (
      <Fragment>
        <Row>
          <Alert color='primary'>
            <div className='alert-body'>
              Студент ще не записав аудіо в цій вправі
            </div>
          </Alert>
        </Row>
      </Fragment>
    )
  }

  return (
    <Fragment>
      <Row>
        {parse(exercise.data.voice_recording.text)}
      </Row>

      {
        !myAnswer ? renderRecorder() : renderPlayer()
      }
    </Fragment>
  )
}

export { VoiceRecording }
