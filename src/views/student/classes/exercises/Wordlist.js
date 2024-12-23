import { Fragment } from "react"
import { Badge, Button, ListGroupItem } from "reactstrap"
import { Play, PlusSquare } from "react-feather"
import parse from 'html-react-parser'
import { useState } from "react"
import { useEffect } from "react"

const Wordlist = ({
    exercise, exerciseIndex, exerciseNativeIndex, exerciseNativeArrayLength, store, setAnswer, sectionPosition, addToVocabulary, commentsButton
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
      { commentsButton ? commentsButton : null }
      {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
        <span className='d-block text-start'>
          <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
        </span>
      )}
      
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

      <div className='divider'>
        <div className='divider-text'>
        
        </div>
      </div>
    </Fragment>
  )
}

export default Wordlist
