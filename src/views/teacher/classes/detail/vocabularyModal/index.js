import { Fragment, createRef, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux'
import { ListGroup, ListGroupItem, Card, CardTitle, CardBody, Label, Input, Button, CardText } from 'reactstrap';

import { Play, Volume2 } from 'react-feather';
import Sidebar from '@components/sidebar'
import { changeParams, changeVocabulary, getVocabulary } from '../store';

import Spinner from '@src/@core/components/spinner/Loading-spinner'


const ClassVocabularyModal = ({ store, open, close }) => {
  const dispatch = useDispatch()
  const vocabularyEndRef = createRef(null)
  const { vocabulary } = store

  const [audio, setAudio] = useState(null)

  useEffect(() => {
    if (audio) {
      audio.play()
      setAudio(null)
    }
  }, audio)

  let playAudio = (url) => {
    setAudio(new Audio(url))
  }

  useEffect(() => {
    if (open) {
      dispatch(changeVocabulary({
        params: {
          itemsPerPage: 10,
          currentPage: 1,
          q: '',
          isLoadMore: false
        },
        isMorePages: false
      }))
      dispatch(getVocabulary())
    }
  }, [open])

  useEffect(() => {
    if (vocabulary.params.currentPage !== 1) {
      vocabularyEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [vocabulary.params.currentPage])



  let initAudio = (phrase) => {
    const SpeechRecognition =  window.SpeechRecognition || window.webkitSpeechRecognition;   
    let recognition = new SpeechRecognition();

    console.log(phrase, window.speechSynthesis.getVoices())
    const utterThis = new SpeechSynthesisUtterance(phrase);
    utterThis.voice = window.speechSynthesis.getVoices().find(voice => voice.lang === 'en-US');
    // utterThis.volume = 1;
    // utterThis.rate = 1;
    // utterThis.pitch = 1.3;
    utterThis.addEventListener("error", (event) => {
      console.log(
        `An error has occurred with the speech synthesis: ${event}`,
      );
    });

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterThis);
  };

  console.log(vocabulary.params)

  const renderWords = () => {
    if (vocabulary.isLoading) {
      return (
        <Card style={{border: '1px'}}>
          <CardBody>
            <Spinner />
          </CardBody>
        </Card>
      )
    }

    if (!vocabulary.isLoading && vocabulary.items.length === 0) {
      return (
        <Card className='text-center mb-3'>
          <CardBody>
            <CardText>Ваш словник пустий.</CardText>
          </CardBody>
        </Card>
      )
    }

    return (
      <Fragment>
        {vocabulary.items.map(renderWord)}
        {
          vocabulary.isMorePages && (
            <Card className='text-center mb-3'>
              <CardBody>
                <Button
                  onClick={() => {
                    dispatch(changeVocabulary({
                      params: {
                        ...vocabulary.params,
                        currentPage: parseInt(vocabulary.params.currentPage) + 1,
                        isLoadMore: true
                      }
                    }))
                    dispatch(getVocabulary())
                  }}
                >
                  Завантажити ще
                </Button>
              </CardBody>
            </Card>
          )
        }
      </Fragment>
    )
  }

  const renderWord = (word) => {
    return (
      <Card style={{border: '1px'}}>
        <Fragment>
          <CardBody>
            <div className="d-flex">
              <div 
                className="avatar rounded me-1 bg-light-primary"
                onClick={(e) => {
                  if (word.audioUrl) {
                    playAudio(word.audioUrl)
                  } else {
                    initAudio(word.phrase)
                  }
                }
              }>
              <span className="avatar-content">
                <Play size={20} />
              </span>
              </div>
              <div>
                <h6 className="mb-0">{word.phrase}</h6>
                <small>{word.translation}</small>
                {
                  word.customTranslation && word.customTranslation.trim() !== '' && (
                    <small>{word.customTranslation}</small>
                  )
                }
                
              </div>
              
            </div>
          </CardBody>
        </Fragment>
      </Card>
    )
  }

  return (
    <Sidebar
      size='lg'
      open={open}
      title='Словник'
      headerClassName='mb-1'
      contentClassName='pt-0'
      toggleSidebar={close}
    >
      <Fragment ref={vocabularyEndRef}>
        <div className='mb-1'>
          <Label className='form-label' for='vocabularySearchInput'>
            Пошук:
          </Label>
          <Input
            type='email'
            id='vocabularySearchInput'
            placeholder=''
            defaultValue={vocabulary.params.q}
            onChange={(e) => {
              console.log(e.target.value)
              dispatch(changeVocabulary({
                params: {
                  ...vocabulary.params,
                  q: e.target.value
                }
              }))
              dispatch(getVocabulary())
            }}
          />
        </div>
        {renderWords()}
        
        </Fragment>
    </Sidebar>
  )
}

export default ClassVocabularyModal
