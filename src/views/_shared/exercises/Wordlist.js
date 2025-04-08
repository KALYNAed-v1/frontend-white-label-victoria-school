import { Fragment } from "react"
import { Button, ListGroupItem } from "reactstrap"
import { Play, PlusSquare } from "react-feather"
import { useState } from "react"
import { useEffect } from "react"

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
const Wordlist = ({
    exercise, addToVocabulary
}) => {
  const [audio, setAudio] = useState(null)

  useEffect(() => {
    if (audio) {
      audio.play()
      setAudio(null)
    }
  }, audio)

  let playAudio = (url) => {
    return () => {
      setAudio(new Audio(url))
    }
  }

  const handleAddToVocabulary = (item) => {
    return () => {
      addToVocabulary(item.word, item.translation)
    }
  }

  let initAudio = (phrase) => {
    return () => {
      if (window.speechSynthesis.paused || window.speechSynthesis.pending || window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel()
      }
  
      const utterThis = new SpeechSynthesisUtterance(phrase);
      utterThis.voice = window.speechSynthesis.getVoices()[0];
      window.speechSynthesis.speak(utterThis);
    }
  };

  return (
    <Fragment>
      {exercise.data.wordlist.propositions.map(item => {
        return (
          <ListGroupItem className='draggable' key={item.index}>
            <div className='d-flex align-items-center'>
              <div className="me-1">
                <Button outline onClick={handleAddToVocabulary(item)}>
                  <PlusSquare size={20} />
                </Button>
              </div>
              <div>
                <Button outline onClick={item.audioUrl ? playAudio(item.audioUrl) : initAudio(item.word) }>
                  <Play size={20} />
                </Button>
              </div>
              <div style={{ marginLeft: 10 }}>
                <h5 className='mt-0'>{item.word}</h5>
                {item.translation}
              </div>
            </div>
          </ListGroupItem>
        )
      })}
    </Fragment>
  )
}

export { Wordlist }
