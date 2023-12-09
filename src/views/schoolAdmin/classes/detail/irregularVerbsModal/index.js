import { ListGroup, ListGroupItem, Card, CardTitle, CardBody, Label, Input, Button, CardText } from 'reactstrap';

// ** Custom Components
import Sidebar from '@components/sidebar'
import { Fragment, useState } from 'react';
import { Volume2 } from 'react-feather';

const irregularVerbs = [
  {
    "v1": "arise",
    "v2": "arose",
    "v3": "arisen"
  },
  {
    "v1": "awake",
    "v2": "awoke",
    "v3": "awoken"
  },
  {
    "v1": "be",
    "v2": "was/were",
    "v3": "been"
  },
  {
    "v1": "bear",
    "v2": "bore",
    "v3": "born(e)"
  },
  {
    "v1": "beat",
    "v2": "beat",
    "v3": "beaten"
  },
  {
    "v1": "become",
    "v2": "became",
    "v3": "become"
  },
  {
    "v1": "begin",
    "v2": "began",
    "v3": "begun"
  },
  {
    "v1": "bend",
    "v2": "bent",
    "v3": "bent"
  },
  {
    "v1": "bet",
    "v2": "bet",
    "v3": "bet"
  },
  {
    "v1": "bind",
    "v2": "bound",
    "v3": "bound"
  },
  {
    "v1": "bite",
    "v2": "bit",
    "v3": "bitten"
  },
  {
    "v1": "bleed",
    "v2": "bled",
    "v3": "bled"
  },
  {
    "v1": "blow",
    "v2": "blew",
    "v3": "blown"
  },
  {
    "v1": "break",
    "v2": "broke",
    "v3": "broken"
  },
  {
    "v1": "breed",
    "v2": "bred",
    "v3": "bred"
  },
  {
    "v1": "bring",
    "v2": "brought",
    "v3": "brought"
  },
  {
    "v1": "broadcast",
    "v2": "broadcast",
    "v3": "broadcast"
  },
  {
    "v1": "build",
    "v2": "built",
    "v3": "built"
  },
  {
    "v1": "burn",
    "v2": "burnt/burned",
    "v3": "burnt/burned"
  },
  {
    "v1": "burst",
    "v2": "burst",
    "v3": "burst"
  },
  {
    "v1": "buy",
    "v2": "bought",
    "v3": "bought"
  },
  {
    "v1": "can",
    "v2": "could",
    "v3": "been able"
  },
  {
    "v1": "catch",
    "v2": "caught",
    "v3": "caught"
  },
  {
    "v1": "choose",
    "v2": "chose",
    "v3": "chosen"
  },
  {
    "v1": "cling",
    "v2": "clung",
    "v3": "clung"
  },
  {
    "v1": "come",
    "v2": "came",
    "v3": "come"
  },
  {
    "v1": "cost",
    "v2": "cost",
    "v3": "cost"
  },
  {
    "v1": "creep",
    "v2": "crept",
    "v3": "crept"
  },
  {
    "v1": "cut",
    "v2": "cut",
    "v3": "cut"
  },
  {
    "v1": "deal",
    "v2": "dealt",
    "v3": "dealt"
  },
  {
    "v1": "dig",
    "v2": "dug",
    "v3": "dug"
  },
  {
    "v1": "do",
    "v2": "did",
    "v3": "done"
  },
  {
    "v1": "draw",
    "v2": "drew",
    "v3": "drawn"
  },
  {
    "v1": "dream",
    "v2": "dreamt/dreamed",
    "v3": "dreamt/dreamed"
  },
  {
    "v1": "drink",
    "v2": "drank",
    "v3": "drunk"
  },
  {
    "v1": "drive",
    "v2": "drove",
    "v3": "driven"
  },
  {
    "v1": "eat",
    "v2": "ate",
    "v3": "eaten"
  },
  {
    "v1": "fall",
    "v2": "fell",
    "v3": "fallen"
  },
  {
    "v1": "feed",
    "v2": "fed",
    "v3": "fed"
  },
  {
    "v1": "feel",
    "v2": "felt",
    "v3": "felt"
  },
  {
    "v1": "fight",
    "v2": "fought",
    "v3": "fought"
  },
  {
    "v1": "find",
    "v2": "found",
    "v3": "found"
  },
  {
    "v1": "fly",
    "v2": "flew",
    "v3": "flown"
  },
  {
    "v1": "forbid",
    "v2": "forbade",
    "v3": "forbidden"
  },
  {
    "v1": "forget",
    "v2": "forgot",
    "v3": "forgotten"
  },
  {
    "v1": "forgive",
    "v2": "forgave",
    "v3": "forgiven"
  },
  {
    "v1": "freeze",
    "v2": "froze",
    "v3": "frozen"
  },
  {
    "v1": "get",
    "v2": "got",
    "v3": "got"
  },
  {
    "v1": "give",
    "v2": "gave",
    "v3": "given"
  },
  {
    "v1": "go",
    "v2": "went",
    "v3": "gone"
  },
  {
    "v1": "grind",
    "v2": "ground",
    "v3": "ground"
  },
  {
    "v1": "grow",
    "v2": "grew",
    "v3": "grown"
  },
  {
    "v1": "hang",
    "v2": "hung",
    "v3": "hung"
  },
  {
    "v1": "have",
    "v2": "had",
    "v3": "had"
  },
  {
    "v1": "hear",
    "v2": "heard",
    "v3": "heard"
  },
  {
    "v1": "hide",
    "v2": "hid",
    "v3": "hidden"
  },
  {
    "v1": "hit",
    "v2": "hit",
    "v3": "hit"
  },
  {
    "v1": "hold",
    "v2": "held",
    "v3": "held"
  },
  {
    "v1": "hurt",
    "v2": "hurt",
    "v3": "hurt"
  },
  {
    "v1": "keep",
    "v2": "kept",
    "v3": "kept"
  },
  {
    "v1": "kneel",
    "v2": "knelt",
    "v3": "knelt"
  },
  {
    "v1": "know",
    "v2": "knew",
    "v3": "known"
  },
  {
    "v1": "lay",
    "v2": "laid",
    "v3": "laid"
  },
  {
    "v1": "lead",
    "v2": "led",
    "v3": "led"
  },
  {
    "v1": "lean",
    "v2": "leant/leaned",
    "v3": "leant/leaned"
  },
  {
    "v1": "learn",
    "v2": "learnt/learned",
    "v3": "learnt/learned"
  },
  {
    "v1": "leave",
    "v2": "left",
    "v3": "left"
  },
  {
    "v1": "lent",
    "v2": "lent",
    "v3": "lent"
  },
  {
    "v1": "lie (in bed)",
    "v2": "lay",
    "v3": "lain"
  },
  {
    "v1": "lie (to not tell the truth)",
    "v2": "lied",
    "v3": "lied"
  },
  {
    "v1": "light",
    "v2": "lit/lighted",
    "v3": "lit/lighted"
  },
  {
    "v1": "lose",
    "v2": "lost",
    "v3": "lost"
  },
  {
    "v1": "make",
    "v2": "made",
    "v3": "made"
  },
  {
    "v1": "may",
    "v2": "might",
    "v3": "…"
  },
  {
    "v1": "mean",
    "v2": "meant",
    "v3": "meant"
  },
  {
    "v1": "meet",
    "v2": "met",
    "v3": "met"
  },
  {
    "v1": "mow",
    "v2": "mowed",
    "v3": "mown/mowed"
  },
  {
    "v1": "must",
    "v2": "had to",
    "v3": "…"
  },
  {
    "v1": "overtake",
    "v2": "overtook",
    "v3": "overtaken"
  },
  {
    "v1": "pay",
    "v2": "paid",
    "v3": "paid"
  },
  {
    "v1": "put",
    "v2": "put",
    "v3": "put"
  },
  {
    "v1": "read",
    "v2": "read",
    "v3": "read"
  },
  {
    "v1": "ride",
    "v2": "rode",
    "v3": "ridden"
  },
  {
    "v1": "ring",
    "v2": "rang",
    "v3": "rung"
  },
  {
    "v1": "rise",
    "v2": "rose",
    "v3": "risen"
  },
  {
    "v1": "run",
    "v2": "ran",
    "v3": "run"
  },
  {
    "v1": "saw",
    "v2": "sawed",
    "v3": "sawn/sawed"
  },
  {
    "v1": "say",
    "v2": "said",
    "v3": "said"
  },
  {
    "v1": "see",
    "v2": "saw",
    "v3": "seen"
  },
  {
    "v1": "sell",
    "v2": "sold",
    "v3": "sold"
  },
  {
    "v1": "send",
    "v2": "sent",
    "v3": "sent"
  },
  {
    "v1": "set",
    "v2": "set",
    "v3": "set"
  },
  {
    "v1": "sew",
    "v2": "sewed",
    "v3": "sewn/sewed"
  },
  {
    "v1": "shake",
    "v2": "shook",
    "v3": "shaken"
  },
  {
    "v1": "shall",
    "v2": "should",
    "v3": "…"
  },
  {
    "v1": "shed",
    "v2": "shed",
    "v3": "shed"
  },
  {
    "v1": "shine",
    "v2": "shone",
    "v3": "shone"
  },
  {
    "v1": "shoot",
    "v2": "shot",
    "v3": "shot"
  },
  {
    "v1": "show",
    "v2": "showed",
    "v3": "shown"
  },
  {
    "v1": "shrink",
    "v2": "shrank",
    "v3": "shrunk"
  },
  {
    "v1": "shut",
    "v2": "shut",
    "v3": "shut"
  },
  {
    "v1": "sing",
    "v2": "sang",
    "v3": "sung"
  },
  {
    "v1": "sink",
    "v2": "sank",
    "v3": "sunk"
  },
  {
    "v1": "sit",
    "v2": "sat",
    "v3": "sat"
  },
  {
    "v1": "sleep",
    "v2": "slept",
    "v3": "slept"
  },
  {
    "v1": "slide",
    "v2": "slid",
    "v3": "slid"
  },
  {
    "v1": "smell",
    "v2": "smelt",
    "v3": "smelt"
  },
  {
    "v1": "sow",
    "v2": "sowed",
    "v3": "sown/sowed"
  },
  {
    "v1": "speak",
    "v2": "spoke",
    "v3": "spoken"
  },
  {
    "v1": "spell",
    "v2": "spelt/spelled",
    "v3": "spelt/spelled"
  },
  {
    "v1": "spend",
    "v2": "spent",
    "v3": "spent"
  },
  {
    "v1": "spill",
    "v2": "spilt/spilled",
    "v3": "spilt/spilled"
  },
  {
    "v1": "spit",
    "v2": "spat",
    "v3": "spat"
  },
  {
    "v1": "spread",
    "v2": "spread",
    "v3": "spread"
  },
  {
    "v1": "stand",
    "v2": "stood",
    "v3": "stood"
  },
  {
    "v1": "steal",
    "v2": "stole",
    "v3": "stolen"
  },
  {
    "v1": "stick",
    "v2": "stuck",
    "v3": "stuck"
  },
  {
    "v1": "sting",
    "v2": "stung",
    "v3": "stung"
  },
  {
    "v1": "stink",
    "v2": "stank",
    "v3": "stunk"
  },
  {
    "v1": "strike",
    "v2": "struck",
    "v3": "struck"
  },
  {
    "v1": "swear",
    "v2": "swore",
    "v3": "sworn"
  },
  {
    "v1": "sweep",
    "v2": "swept",
    "v3": "swept"
  },
  {
    "v1": "swell",
    "v2": "swelled",
    "v3": "swollen/swelled"
  },
  {
    "v1": "swim",
    "v2": "swam",
    "v3": "swum"
  },
  {
    "v1": "swing",
    "v2": "swung",
    "v3": "swung"
  },
  {
    "v1": "take",
    "v2": "took",
    "v3": "taken"
  },
  {
    "v1": "teach",
    "v2": "taught",
    "v3": "taught"
  },
  {
    "v1": "tear",
    "v2": "tore",
    "v3": "torn"
  },
  {
    "v1": "tell",
    "v2": "told",
    "v3": "told"
  },
  {
    "v1": "think",
    "v2": "thought",
    "v3": "thought"
  },
  {
    "v1": "throw",
    "v2": "threw",
    "v3": "thrown"
  },
  {
    "v1": "understand",
    "v2": "understood",
    "v3": "understood"
  },
  {
    "v1": "wake",
    "v2": "woke",
    "v3": "woken"
  },
  {
    "v1": "wear",
    "v2": "wore",
    "v3": "worn"
  },
  {
    "v1": "weep",
    "v2": "wept",
    "v3": "wept"
  },
  {
    "v1": "will",
    "v2": "would",
    "v3": "…"
  },
  {
    "v1": "win",
    "v2": "won",
    "v3": "won"
  },
  {
    "v1": "wind",
    "v2": "wound",
    "v3": "wound"
  },
  {
    "v1": "write",
    "v2": "wrote",
    "v3": "written"
  }
]


const IrregularVerbsModal = ({ open, close }) => {
  const [search, setSearch] = useState('')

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
                    <Button color='primary' onClick={() => { initAudio(iv.v1) }}>
                      <Volume2 size={14} />
                    </Button>
                  </ListGroupItem>
                  <ListGroupItem className='d-flex justify-content-between align-items-center'>
                    <span>{iv.v2}</span>
                    <Button color='primary' onClick={() => { initAudio(iv.v2) }}>
                      <Volume2 size={14} />
                    </Button>
                  </ListGroupItem>
                  <ListGroupItem className='d-flex justify-content-between align-items-center'>
                    <span>{iv.v3}</span>
                    <Button color='primary'  onClick={() => { initAudio(iv.v3) }}>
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
