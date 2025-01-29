import { Fragment, useEffect, useState } from "react"
import { Badge, Button, Col, Row } from "reactstrap"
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

const VoiceRecording = ({
    exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength, store, setAnswer, sectionPosition, commentsButton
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

  const myAnswer = store.myAnswers[exercise.id] ? store.myAnswers[exercise.id] : null

  useEffect(() => {
    if (!recorderControls.recordingBlob) return;

    console.log('recorded')

    setAudioFile(recorderControls.recordingBlob)

  }, [recorderControls.recordingBlob])

  const onRecordingComplete = (fileBlob) => {
    setAudioFile(recorderControls.recordingBlob)
  }

  const renderRecorder = () => {
    return audioFile && !recorderControls.isPaused && !recorderControls.isRecording ? (
      <Fragment>
        <Col xs={12}>
          <div className="d-flex align-items-center justify-content-center text-center">
            <audio src={URL.createObjectURL(audioFile)} controls={true} />
          </div>
        </Col>
        <Col xs={12}>
          <div className="d-flex align-items-center justify-content-center text-center">
            <Button style={{ marginRight: 10 }} outline color='primary' disabled={isLoading} className='mt-1' onClick={async () => {
              setLoading(true)
              const fileBase64 = await blobToBase64(audioFile)

              const { data } = await useApi.studentClassUploadVoiceRecording(store.class.id, {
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
            <Button outline color='primary' className='mt-1' disabled={isLoading} onClick={() => {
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
  
  return (
    <Fragment>
      { commentsButton ? commentsButton : null }
      {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
        <span className='d-block text-start'>
          <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
        </span>
      )}

      <Row>
        {parse(exercise.data.voice_recording.text)}
      </Row>
      
      {
        !myAnswer ? renderRecorder() : (
          <div className="d-flex align-items-center justify-content-center text-center">
            <audio src={myAnswer.includes('data:audio') ? URL.createObjectURL(base64ToBlob(myAnswer.split(',')[1], 'data:audio/webm;codecs=opus;')) : myAnswer} controls={true} />
          </div>
        )
      }

      <div className='divider'>
        <div className='divider-text'>
        
        </div>
      </div>
      
    </Fragment>
  )
}

export default VoiceRecording
