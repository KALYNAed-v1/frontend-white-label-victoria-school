import { ListGroup, ListGroupItem, Card, CardTitle, CardBody, Label, Input, Button, CardText } from 'reactstrap';

// ** Custom Components
import Sidebar from '@components/sidebar'
import { Fragment, useState } from 'react';
import { Volume2 } from 'react-feather';

import irregularVerbs from '../../../../../configs/irregularVerbs';
import { useEffect } from 'react';


const IrregularVerbsModal = ({ open, close }) => {
  const [search, setSearch] = useState('')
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

    console.log(utterThis.text);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterThis);
  };

  let irregularVerbsFiltered = irregularVerbs.filter((iv) => {
    if (search && search !== '') {
      if (iv.v1.includes(search.toLowerCase()) || iv.v2.includes(search.toLowerCase()) || iv.v3.includes(search.toLowerCase())) {
        return true
      }

      return false
    }

    return true
  })


  return (
    <Sidebar
      size='lg'
      open={open}
      title='Неправильні дієслова'
      headerClassName='mb-1'
      contentClassName='pt-0'
      toggleSidebar={close}
    >
      <Fragment>
        <div className='mb-1'>
          <Label className='form-label' for='irregularVerbsSearchInput'>
            Пошук:
          </Label>
          <Input
            type='email'
            id='irregularVerbsSearchInput'
            placeholder=''
            value={search}
            onChange={(e) => {
              setSearch(e.target.value.trim())
            }}
          />
        </div>
      
        {
          irregularVerbsFiltered.length > 0 ? irregularVerbsFiltered.map((iv) => (
            <Card>
              <CardBody>
                <CardTitle tag='h4'>{iv.v1}</CardTitle>
                <ListGroup numbered>
                  <ListGroupItem className='d-flex justify-content-between align-items-center'>
                    <span>{iv.v1}</span>
                    <Button color='primary' onClick={() => { iv.v1AudioLink ? playAudio(iv.v1AudioLink) : initAudio(iv.v1) }}>
                      <Volume2 size={14} />
                    </Button>
                  </ListGroupItem>
                  <ListGroupItem className='d-flex justify-content-between align-items-center'>
                    <span>{iv.v2}</span>
                    <Button color='primary' onClick={() => { iv.v2AudioLink ? playAudio(iv.v2AudioLink) : initAudio(iv.v2) }}>
                      <Volume2 size={14} />
                    </Button>
                  </ListGroupItem>
                  <ListGroupItem className='d-flex justify-content-between align-items-center'>
                    <span>{iv.v3}</span>
                    <Button color='primary'  onClick={() => { iv.v3AudioLink ? playAudio(iv.v3AudioLink) : initAudio(iv.v3) }}>
                      <Volume2 size={14} />
                    </Button>
                  </ListGroupItem>
                </ListGroup>
              </CardBody>
            </Card>
          )) : (
            <Card className='text-center mb-3'>
              <CardBody>
                <CardText>За вашим запитом нічого не знайдено.</CardText>
              </CardBody>
            </Card>
          )
        }
        </Fragment>
    </Sidebar>
  )
}

export default IrregularVerbsModal
