import { Fragment, useEffect, useState } from "react"
import { Alert, Badge, Button, Col, Row } from "reactstrap"
import parse from 'html-react-parser'
import { AudioRecorder, useAudioRecorder } from 'react-audio-voice-recorder';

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
    exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength, store, setAnswer, sectionPosition
}) => {
  const myAnswer = store.userAnswers[exercise.id] ? store.userAnswers[exercise.id] : null

  const renderPlayer = () => {
    return (
      <div className="d-flex align-items-center justify-content-center text-center">
        <audio src={myAnswer.includes('data:audio') ? URL.createObjectURL(base64ToBlob(myAnswer.split(',')[1], 'data:audio/webm;codecs=opus;')) : myAnswer} controls={true} />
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
        !myAnswer ? renderAnswerNotRecorded() : renderPlayer()
      }

      <div className='divider'>
        <div className='divider-text'>
        
        </div>
      </div>
      
    </Fragment>
  )
}

export default VoiceRecording
