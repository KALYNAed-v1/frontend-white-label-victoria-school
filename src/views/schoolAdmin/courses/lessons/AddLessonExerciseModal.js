// ** React Imports
import { Fragment, useState, createRef } from 'react'


// ** Reactstrap Imports
import {
  Card,
  Row,
  Col,
  Modal,
  Input,
  Label,
  Button,
  ModalBody,
  ModalHeader,
  FormFeedback,
  UncontrolledTooltip,
  CardImg,
  CardImgOverlay,
  CardTitle,
  CardText,
  CardFooter,
  ListGroup,
  ListGroupItem
} from 'reactstrap'

// ** Third Party Components
// import toast from 'react-hot-toast'
import { useForm, Controller } from 'react-hook-form'
import Select, { components } from 'react-select'
//import { useNavigate } from 'react-router-dom'

// ** Utils

// import useApi from '@src/api'

// ** Styles
import '@styles/react/libs/react-select/_react-select.scss'
import '@styles/react/libs/editor/editor.scss'

import { selectThemeColors } from '@utils'
import { useDispatch, useSelector } from 'react-redux'
import { createLessonExercise } from './store'
import { HelpCircle, Plus, X, FileText, DownloadCloud } from 'react-feather'
import { Editor } from 'react-draft-wysiwyg'
import { EditorState, convertToRaw } from 'draft-js'
import draftToHtml from 'draftjs-to-html';
import { useDropzone } from 'react-dropzone'

import toast from 'react-hot-toast'

import imageExerciseImg from '@src/assets/images/courses/exercises/image.png'
import gifExerciseImg from '@src/assets/images/courses/exercises/gif.png'
import videoExerciseImg from '@src/assets/images/courses/exercises/video.png'
import audioExerciseImg from '@src/assets/images/courses/exercises/audio.png'

import articleExerciseImg from '@src/assets/images/courses/exercises/article.png'
import fillInGapsFromBoxExerciseImg from '@src/assets/images/courses/exercises/fill-in-gaps-from-the-box.png'
import fillInGapsExerciseImg from '@src/assets/images/courses/exercises/fill-in-the-gaps.png'
import wordOrderExerciseImg from '@src/assets/images/courses/exercises/word-order.png'
import matchTheWordsExerciseImg from '@src/assets/images/courses/exercises/match-the-words.png'
import chooseCorrectOptionExerciseImg from '@src/assets/images/courses/exercises/choose-the-correct-option.png'
import trueFalseExerciseImg from '@src/assets/images/courses/exercises/true-false.png'
import testExerciseImg from '@src/assets/images/courses/exercises/test.png'
import pdfExerciseImg from '@src/assets/images/courses/exercises/pdf.png'
import notifyExerciseImg from '@src/assets/images/courses/exercises/notify.png'
import voiceRecordingExerciseImg from '@src/assets/images/courses/exercises/voice-recording.png'
import externalLinkExerciseImg from '@src/assets/images/courses/exercises/external-link.png'
import wordwallExerciseImg from '@src/assets/images/courses/exercises/wordwall.png'
import quizletExerciseImg from '@src/assets/images/courses/exercises/quizlet.png'
import miroExerciseImg from '@src/assets/images/courses/exercises/miro.png'
import learningappsExerciseImg from '@src/assets/images/courses/exercises/learningapps.png'
import sortIntoColumnsExerciseImg from '@src/assets/images/courses/exercises/sort-into-columns.png'
import labelThePicturesExerciseImg from '@src/assets/images/courses/exercises/label-the-pictures.png'
import streamableExerciseImg from '@src/assets/images/courses/exercises/streamable.png'
import sortSentencesExerciseImg from '@src/assets/images/courses/exercises/sort-sentences.jpeg'
import wordlistExerciseImg from '@src/assets/images/courses/exercises/wordlist.jpeg'
import imageSetExerciseImg from '@src/assets/images/courses/exercises/image-set.png'
import figmaExerciseImg from '@src/assets/images/courses/exercises/figma.png'
import { editorReplaceNewLine } from '../../../../utility/stringUtils'

const defaultValues = {
  name: '',
  imageFile: ''
}

const articleTypes = [
  { value: 'article', label: 'Стаття' },
  { value: 'plain_text', label: 'Текст' },
  { value: 'custom_text', label: 'Написання' }
]

const audioTypes = [
  { value: 'file', label: 'Файл' },
  { value: 'google_drive', label: 'Google Drive' },
  { value: 'link', label: 'Посилання на MP3/WAV файл' }
]

const trueFalseSelectOptions = [
  { value: 1, label: 'Правильно' },
  { value: 0, label: 'Неправильно' },
]

const voiceRecordingDurationOptions = [
  { value: '30', label: '00:30' },
  { value: '60', label: '01:00' },
  { value: '90', label: '01:30' },
  { value: '120', label: '02:00' },
  { value: '150', label: '02:30' },
  { value: '180', label: '03:00' }
]

const exerciseTypeOptions = [
  { value: 'image', label: 'Ілюстрація' },
  { value: 'image_set', label: 'Сет картинок' },
  { value: 'gif', label: 'GIF' },
  { value: 'video', label: 'Відео' },
  { value: 'audio', label: 'Аудіо файл' },
  { value: 'article', label: 'Стаття, текст або написання' },
  { value: 'fill_in_gaps_from_box', label: 'Вставити слово зі списку' },
  { value: 'fill_in_gaps', label: 'Вставити пропущено слово' },
  { value: 'word_order', label: 'Порядок слів'},
  { value: 'match_the_words', label: 'Поєднати слова'},
  { value: 'choose_correct_option', label: 'Обрати правильний варіант'},
  { value: 'sort_into_columns', label: 'Сортувати слова по колонкам'},
  { value: 'label_the_pictures', label: 'Картинки та слова'},
  { value: 'sort_sentences', label: 'Порядок речень'},
  { value: 'wordlist', label: 'Список слів'},
  { value: 'true_false', label: 'Правда або ні?' },
  { value: 'test', label: 'Тест' },
  { value: 'pdf', label: 'PDF з Google Drive' },
  { value: 'notify', label: 'Підказка для вчителя' },
  { value: 'voice_recording', label: 'Запис аудіо' },
  { value: 'external_link', label: 'Зовнішнє посилання' },
  { value: 'streamable', label: 'Streamable.io' },
  { value: 'wordwall_integration', label: 'Wordwall' },
  { value: 'quizlet_integration', label: 'Quizlet' },
  { value: 'miro_integration', label: 'Miro' },
  { value: 'figma', label: 'FigJam' },
  { value: 'learningapps_integration', label: 'LearningApps.org' }
]

const AddLessonExerciseModal = (props) => {
  const show = props.show || false
  const dispatch = useDispatch()
  const store = useSelector(state => state.schoolAdminCoursesLessonDetail)
  const [nameEditorState, setNameEditorState] = useState(EditorState.createEmpty())

  const [selectedExerciseType, setSelectedExerciseType] = useState(null)
  const [imageFile, setImageFile] = useState(null)
  const [imageFileName, setImageFileName] = useState(null)
  const [imageFileMime, setImageFileMime] = useState(null)

  const [imageSetFiles, setImageSetFiles] = useState([])

  const [gifFile, setGifFile] = useState(null)
  const [gifFileName, setGifFileName] = useState(null)
  const [gifFileMime, setGifFileMime] = useState(null)
  const [audioFile, setAudioFile] = useState(null)
  const [audioFileName, setAudioFileName] = useState(null)
  const [audioFileMime, setAudioFileMime] = useState(null)
  const [audioScript, setAudioScript] = useState(null)
  const [audioType, setAudioType] = useState('file')
  const [audioUrl, setAudioUrl] = useState(null)

  const [audioScriptEditorState, setAudioScriptEditorState] = useState(EditorState.createEmpty())

  const [videoUrl, setVideoUrl] = useState(null)
  const [externalLinkUrl, setExternalLinkUrl] = useState(null)
  const [pdfUrl, setPdfUrl] = useState(null)
  const [wordwallUrl, setWordwallUrl] = useState(null)
  const [quizletLink, setQuizletLink] = useState(null)
  const [learningAppsLink, setLearningAppsLink] = useState(null)
  const [miroLink, setMiroLink] = useState(null)
  const [streamableLink, setStreamableLink] = useState(null)
  const [figmaLink, setFigmaLink] = useState(null)
  

  const [notifyText, setNotifyText] = useState(null)
  const [notifyColor, setNotifyColor] = useState('primary')
  const [notifyTextEditorState, setNotifyTextEditorState] = useState(EditorState.createEmpty())

  const [articleImageFile, setArticleImageFile] = useState(null)
  const [articleImageFileName, setArticleFileName] = useState(null)
  const [articleImageFileMime, setArticleFileMime] = useState(null)
  const [articleType, setArticleType] = useState('article')
  const [articleHeading, setArticleHeading] = useState('')
  const [articleHeadingEditorState, setArticleHeadingEditorState] = useState(EditorState.createEmpty())
  const [articleTextEditorState, setArticleTextEditorState] = useState(EditorState.createEmpty())
  const [articleText, setArticleText] = useState('')

  const [sortIntoColumnsText, setSortIntoColumnsText] = useState('')
  const [sortIntoColumnsPropositions, setSortIntoColumnsPropositions] = useState([
    {
      index: 0,
      text: '',
      name: ''
    }
  ])

  const [labelThePicturesText, setLabelThePicturesText] = useState('')
  const [labelThePictures, setLabelThePictures] = useState([
    {
      index: 0,
      text: '',
      image: ''
    }
  ])

  const [wordOrderText, setWordOrderText] = useState('')
  const [wordOrderPropositions, setWordOrderPropositions] = useState([
    {
      index: 0,
      text: ''
    }
  ])

  const [sortSentences, setSortSentences] = useState([{
    index: 0,
    text: ''
  }])

  const [wordlist, setWordlist] = useState([{
    index: 0,
    word: '',
    translation: ''
  }])

  const [testQuestions, setTestQuestions] = useState([
    {
      index: 0,
      text: '',
      answers: [
        {
          index: 0,
          answer: '',
          isCorrect: false
        },
        {
          index: 1,
          answer: '',
          isCorrect: false
        }
      ]
    }
  ])

  const [matchTheWords, setMatchTheWords] = useState([
    {
      index: 0,
      words: {
        left: '',
        right: ''
      }
    }, 
    {
      index: 1,
      words: {
        left: '',
        right: ''
      }
    }
  ])

  const [trueFalse, setTrueFalse] = useState([
    {
      index: 0,
      sentence: '',
      state: 1
    }
  ])

  const [fillInGapsFromBoxText, setFillInGapsFromBoxText] = useState('')
  const [fillInGapsTextFromTheBoxEditorState, setFillInGapsTextFromTheBoxEditorState] = useState(EditorState.createEmpty())

  const [fillInGapsText, setFillInGapsText] = useState('')
  const [fillInGapsTextEditorState, setFillInGapsTextEditorState] = useState(EditorState.createEmpty())

  const [chooseCorrectOptionText, setChooseCorrectOptionText] = useState('')
  const [chooseCorrectOptionTextEditorState, setChooseCorrectOptionTextEditorState] = useState(EditorState.createEmpty())

  const [voiceRecordingText, setVoiceRecordingText] = useState('')
  const [voiceRecordingDuration, setVoiceRecordingDuration] = useState('30')


  const imageFileInputRef = createRef()
  const gifFileInputRef = createRef()
  const audioFileInputRef = createRef()
  const articleImageFileInputRef = createRef()

  const { getRootProps, getInputProps } = useDropzone({
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg']
    },

    onDrop: (acceptedFiles, rejectedFiles) => {
      if (rejectedFiles.length) {
        toast.error('You can only upload image Files!.')
      } else {
        setImageSetFiles([...imageSetFiles, ...acceptedFiles.map(file => Object.assign(file))])
      }
    }
  })

  function reset() {
    setImageSetFiles([])
    setSelectedExerciseType(null)
    setImageFile(null)
    setImageFileName(null)
    setImageFileMime(null)
    setGifFile(null)
    setGifFileName(null)
    setGifFileMime(null)
    setAudioFile(null)
    setAudioFileName(null)
    setAudioFileMime(null)
    setAudioScript(null)
    setAudioType('file')
    setAudioUrl(null)
    setVideoUrl(null)
    setQuizletLink(null)
    setLearningAppsLink(null)
    setMiroLink(null)
    setExternalLinkUrl(null)
    setPdfUrl(null)
    setWordwallUrl(null)
    setNotifyText(null)
    setNotifyColor('primary')
    setArticleImageFile(null)
    setArticleFileName(null)
    setArticleFileMime(null)
    setArticleType('article')
    setArticleHeading('')
    setArticleText('')
    setStreamableLink('')
    setFigmaLink('')
    setWordOrderText('')
    setSortIntoColumnsText('')
    setFillInGapsText('')
    setFillInGapsFromBoxText('')
    setChooseCorrectOptionText('')
    setVoiceRecordingText('')
    setVoiceRecordingDuration('30')
    setSortSentences([{
      index: 0,
      text: ''
    }])
    setWordlist([{
      index: 0,
      word: '',
      translation: ''
    }])
    setTestQuestions([{
      index: 0,
      text: '',
      answers: [
        {
          index: 0,
          answer: '',
          isCorrect: false
        },
        {
          index: 1,
          answer: '',
          isCorrect: false
        }
      ]
    }])
    setWordOrderPropositions([{
      index: 0,
      text: ''
    }])
    setLabelThePicturesText('')
    setLabelThePictures([{
      index: 0,
      text: '',
      image: ''
    }])
    setSortIntoColumnsPropositions([{
      index: 0,
      text: '',
      name: ''
    }])
    setMatchTheWords([
      {
        index: 0,
        words: {
          left: '',
          right: ''
        }
      }, 
      {
        index: 1,
        words: {
          left: '',
          right: ''
        }
      }
    ])
    setTrueFalse([
      {
        index: 0,
        sentence: '',
        state: 1
      }
    ])
    resetForm({
      name: ''
    })
    // imageFileInputRef.current = null
    // gifFileInputRef.current = null
  }

  // ** Hooks
  const {
    control,
    //setError,
    handleSubmit,
    formState: { errors },
    reset: resetForm
  } = useForm({ defaultValues })

  const renderFilePreview = file => {
    if (file.type.startsWith('image')) {
      return <img className='rounded' alt={file.name} src={URL.createObjectURL(file)} height='28' width='28' />
    } else {
      return <FileText size='28' />
    }
  }

  const handleRemoveFile = file => {
    const uploadedFiles = imageSetFiles
    const filtered = uploadedFiles.filter(i => i.name !== file.name)
    setImageSetFiles([...filtered])
  }

  const fileList = imageSetFiles.map((file, index) => (
    <ListGroupItem key={`${file.name}-${index}`} className='d-flex align-items-center justify-content-between'>
      <div className='file-details d-flex align-items-center'>
        <div className='file-preview me-1'>{renderFilePreview(file)}</div>
        <div>
          <p className='file-name mb-0'>{file.name}</p>
        </div>
      </div>
      <Button color='danger' outline size='sm' className='btn-icon' onClick={() => handleRemoveFile(file)}>
        <X size={14} />
      </Button>
    </ListGroupItem>
  ))

  const handleRemoveAllFiles = () => {
    setImageSetFiles([])
  }

  const addTrueFalse = () => {
    const maxIndex = trueFalse.reduce((value, current) => {
      return parseInt(current.index) > parseInt(value) ? parseInt(current.index) : parseInt(value);
    }, 0)

    setTrueFalse(
      trueFalse.concat([
        {
          index: parseInt(maxIndex + 1),
          sentence: '',
          state: 1
        }
      ])
    )
  }

  const removeTrueFalse = (index) => {
    setTrueFalse(trueFalse.filter((wp) => {
      return parseInt(wp.index) !== parseInt(index)
    }))
  }

  const changeTrueFalse = (index, type, value) => {
    setTrueFalse(trueFalse.map((tf) => {
      if (parseInt(tf.index) === parseInt(index)) {
        tf[type] = value;
      }

      return tf;
    }))
  }

  const addMatchTheWords = () => {
    const maxIndex = matchTheWords.reduce((value, current) => {
      return parseInt(current.index) > parseInt(value) ? parseInt(current.index) : parseInt(value);
    }, 0)

    setMatchTheWords(
      matchTheWords.concat([
        {
          index: parseInt(maxIndex + 1),
          words: {
            left: '',
            right: ''
          }
        }
      ])
    )
  }

  const removeMatchTheWords = (index) => {
    setMatchTheWords(matchTheWords.filter((wp) => {
      return parseInt(wp.index) !== parseInt(index)
    }))
  }

  const changeMatchTheWords = (index, type, value) => {
    setMatchTheWords(matchTheWords.map((mtw) => {
      if (parseInt(mtw.index) === parseInt(index)) {
        mtw.words[type] = value;
      }

      return mtw;
    }))
  }

  const addTestQuestion = () => {
    const maxIndex = testQuestions.reduce((value, current) => {
      return parseInt(current.index) > parseInt(value) ? parseInt(current.index) : parseInt(value);
    }, 0)

    setTestQuestions(
      testQuestions.concat([
        {
          index: parseInt(maxIndex + 1),
          text: '',
          answers: [
            {
              index: 0,
              answer: '',
              isCorrect: false
            },
            {
              index: 1,
              answer: '',
              isCorrect: false
            }
          ]
        }
      ])
    )
  }

  const addTestQuestionAnswer = (questionIndex) => {
    const question = testQuestions.find((testQuestion) => testQuestion.index === questionIndex)

    const maxIndex = question.answers.reduce((value, current) => {
      return parseInt(current.index) > parseInt(value) ? parseInt(current.index) : parseInt(value);
    }, 0)

    question.answers.push({
      index: maxIndex + 1,
      answer: '',
      isCorrect: false
    },)

    setTestQuestions(
      testQuestions.map((q) => {
        if (q.index === questionIndex) {
          q = question;
        }

        return q;
      })
    )
  }

  const removeTestQuestionAnswer = (questionIndex, answerIndex) => {
    const question = testQuestions.find((testQuestion) => testQuestion.index === questionIndex)

    question.answers = question.answers.filter((answer) => answer.index !== answerIndex)

    setTestQuestions(
      testQuestions.map((q) => {
        if (q.index === questionIndex) {
          q = question;
        }

        return q;
      })
    )
  }

  const removeTestQuestion = (index) => {
    setTestQuestions(testQuestions.filter((wp) => {
      return parseInt(wp.index) !== parseInt(index)
    }))
  }

  const changeTestQuestionText = (questionIndex, text) => {
    setTestQuestions(
      testQuestions.map((q) => {
        if (q.index === questionIndex) {
          q.text = text;
        }

        return q;
      })
    )
  }

  const changeTestQuestionAnswerText = (questionIndex, answerIndex, text) => {
    setTestQuestions(
      testQuestions.map((q) => {
        if (q.index === questionIndex) {
          q.answers = q.answers.map(qa => {
            if (qa.index === answerIndex) {
              qa.answer = text
            }

            return qa;
          })
        }

        return q;
      })
    )
  }

  const changeTestQuestionAnswerCorrect = (questionIndex, answerIndex, isCorrect) => {
    setTestQuestions(
      testQuestions.map((q) => {
        if (q.index === questionIndex) {
          q.answers = q.answers.map(qa => {
            if (qa.index === answerIndex) {
              qa.isCorrect = isCorrect
            }

            return qa;
          })
        }

        return q;
      })
    )
  }

  const addWordOrderProposition = () => {
    const maxIndex = wordOrderPropositions.reduce((value, current) => {
      return parseInt(current.index) > parseInt(value) ? parseInt(current.index) : parseInt(value);
    }, 0)

    setWordOrderPropositions(
      wordOrderPropositions.concat([
        {
          index: parseInt(maxIndex + 1),
          text: ''
        }
      ])
    )
  }

  const removeWordOrderProposition = (index) => {
    setWordOrderPropositions(wordOrderPropositions.filter((wp) => {
      return parseInt(wp.index) !== parseInt(index)
    }))
  }

  const changeWordOrderProposition = (index, text) => {
    setWordOrderPropositions(wordOrderPropositions.map((wp) => {
      if (parseInt(wp.index) === parseInt(index)) {
        wp.text = text
      }

      return wp;
    }))
  }

  const changeSortSentences = (index, text) => {
    setSortSentences(sortSentences.map((wp) => {
      if (parseInt(wp.index) === parseInt(index)) {
        wp.text = text
      }

      return wp;
    }))
  }

  const addSortSentences = () => {
    const maxIndex = sortSentences.reduce((value, current) => {
      return parseInt(current.index) > parseInt(value) ? parseInt(current.index) : parseInt(value);
    }, 0)

    setSortSentences(
      sortSentences.concat([
        {
          index: parseInt(maxIndex + 1),
          text: ''
        }
      ])
    )
  }

  const removeSortSentences = (index) => {
    setSortSentences(sortSentences.filter((wp) => {
      return parseInt(wp.index) !== parseInt(index)
    }))
  }

  const changeWordlistWord = (index, word) => {
    setWordlist(wordlist.map((wp) => {
      if (parseInt(wp.index) === parseInt(index)) {
        wp.word = word
      }

      return wp;
    }))
  }

  const changeWordlistTranslation = (index, translation) => {
    setWordlist(wordlist.map((wp) => {
      if (parseInt(wp.index) === parseInt(index)) {
        wp.translation = translation
      }

      return wp;
    }))
  }

  const addWordlist = () => {
    const maxIndex = wordlist.reduce((value, current) => {
      return parseInt(current.index) > parseInt(value) ? parseInt(current.index) : parseInt(value);
    }, 0)

    setWordlist(
      wordlist.concat([
        {
          index: parseInt(maxIndex + 1),
          word: '',
          translation: ''
        }
      ])
    )
  }

  const removeWordlist = (index) => {
    setWordlist(wordlist.filter((wp) => {
      return parseInt(wp.index) !== parseInt(index)
    }))
  }

  const addSortIntoColumnsProposition = () => {
    const maxIndex = sortIntoColumnsPropositions.reduce((value, current) => {
      return parseInt(current.index) > parseInt(value) ? parseInt(current.index) : parseInt(value);
    }, 0)

    setSortIntoColumnsPropositions(
      sortIntoColumnsPropositions.concat([
        {
          index: parseInt(maxIndex + 1),
          text: '',
          name: ''
        }
      ])
    )
  }

  const removeSortIntoColumnsProposition = (index) => {
    setSortIntoColumnsPropositions(sortIntoColumnsPropositions.filter((wp) => {
      return parseInt(wp.index) !== parseInt(index)
    }))
  }

  const changeSortIntoColumnsProposition = (index, text) => {
    setSortIntoColumnsPropositions(sortIntoColumnsPropositions.map((wp) => {
      if (parseInt(wp.index) === parseInt(index)) {
        wp.text = text
      }

      return wp;
    }))
  }

  const changeSortIntoColumnsPropositionName = (index, name) => {
    setSortIntoColumnsPropositions(sortIntoColumnsPropositions.map((wp) => {
      if (parseInt(wp.index) === parseInt(index)) {
        wp.name = name
      }

      return wp;
    }))
  }

  const addLabelThePictures = () => {
    const maxIndex = labelThePictures.reduce((value, current) => {
      return parseInt(current.index) > parseInt(value) ? parseInt(current.index) : parseInt(value);
    }, 0)

    setLabelThePictures(
      labelThePictures.concat([
        {
          index: parseInt(maxIndex + 1),
          text: '',
          image: ''
        }
      ])
    )
  }

  const removeLabelThePictures = (index) => {
    setLabelThePictures(labelThePictures.filter((wp) => {
      return parseInt(wp.index) !== parseInt(index)
    }))
  }

  const changeLabelThePicturesText = (index, text) => {
    setLabelThePictures(labelThePictures.map((wp) => {
      if (parseInt(wp.index) === parseInt(index)) {
        wp.text = text
      }

      return wp;
    }))
  }

  const changeLabelThePicturesImage = (index) => {
    return (e) => {
      const reader = new FileReader(),
      files = e.target.files

      reader.onload = function () {
        setLabelThePictures(labelThePictures.map((wp) => {
          if (parseInt(wp.index) === parseInt(index)) {
            wp.image = {
              name: files[0].name,
              type: files[0].type,
              content: reader.result
            }
          }
    
          return wp;
        }))
      }

      reader.readAsDataURL(files[0])
    }
  }

  const onChangeImageFileInput = (e) => {
    const reader = new FileReader(),
      files = e.target.files

    setImageFileName(files[0].name)
    setImageFileMime(files[0].type)

    //imageFileInputRef.current.value = files;
    

    reader.onload = function () {
      setImageFile(reader.result)
    }

    reader.readAsDataURL(files[0])
  }

  const onChangeArticleImageFileInput = (e) => {
    const reader = new FileReader(),
      files = e.target.files

    setArticleFileName(files[0].name)
    setArticleFileMime(files[0].type)

    reader.onload = function () {
      setArticleImageFile(reader.result)
    }

    reader.readAsDataURL(files[0])
  }

  const onChangeAudioFileInput = (e) => {
    const reader = new FileReader(),
      files = e.target.files

    setAudioFileName(files[0].name)
    setAudioFileMime(files[0].type)

    reader.onload = function () {
      setAudioFile(reader.result)
    }

    reader.readAsDataURL(files[0])
  }

  const onChangeGifFileInput = (e) => {
    const reader = new FileReader(),
      files = e.target.files

    setGifFileName(files[0].name)
    setGifFileMime(files[0].type)

    reader.onload = function () {
      setGifFile(reader.result)
    }

    reader.readAsDataURL(files[0])
  }

  function readFile(file){
    return new Promise((resolve, reject) => {
      const fr = new FileReader();  
      fr.onload = () => {
        resolve({
          ...file,
          content: fr.result 
        })
      };
      fr.onerror = reject;
      fr.readAsDataURL(file);
    });
  }

  const onSubmit = async (data) => {
    const dataForCreate = {
      type: selectedExerciseType,
      name: data.name || null,
      position: props.selectedPosition,
      data: {}
    }

    switch (selectedExerciseType) {
      case 'image':
        dataForCreate.data = {
          mime: imageFileMime,
          content: imageFile,
          name: imageFileName
        }
      break

      case 'image_set':
        dataForCreate.data = await Promise.all(imageSetFiles.map(readFile))
      break

      case 'gif':
        dataForCreate.data = {
          mime: gifFileMime,
          content: gifFile,
          name: gifFileName
        }
      break

      case 'audio': {
        let audioScriptHtml = draftToHtml(convertToRaw(audioScriptEditorState.getCurrentContent()))

        dataForCreate.data = {
          mime: audioFileMime,
          content: audioFile,
          name: audioFileName,
          url: audioUrl,
          type: audioType,
          script: editorReplaceNewLine(audioScriptHtml)
        }
      }
      break

      case 'video':
        dataForCreate.data = {
          videoUrl: videoUrl.includes('https://drive.google.com/') ? videoUrl.replace('preview', 'view').replace('view', 'preview') : videoUrl
        }
      break

      case 'pdf':
        dataForCreate.data = {
          pdfLink: pdfUrl.replace('/preview', '/view').replace('/view', '/preview')
        }
      break

      case 'fill_in_gaps_from_box':
        dataForCreate.data = {
          text: editorReplaceNewLine(draftToHtml(convertToRaw(fillInGapsTextFromTheBoxEditorState.getCurrentContent())).toString())
        }
      break

      case 'fill_in_gaps':
        dataForCreate.data = {
          text: editorReplaceNewLine(draftToHtml(convertToRaw(fillInGapsTextEditorState.getCurrentContent())).toString())
        }
      break

      case 'choose_correct_option':
        dataForCreate.data = {
          text: editorReplaceNewLine(draftToHtml(convertToRaw(chooseCorrectOptionTextEditorState.getCurrentContent())).toString())
        }
      break

      case 'word_order':
        dataForCreate.data = {
          propositions: wordOrderPropositions
        }
      break

      case 'wordlist':
        dataForCreate.data = {
          propositions: wordlist
        }
      break

      case 'sort_sentences':
        dataForCreate.data = {
          propositions: sortSentences
        }
      break

      case 'sort_into_columns':
        dataForCreate.data = {
          propositions: sortIntoColumnsPropositions
        }
      break

      case 'label_the_pictures':
        dataForCreate.data = labelThePictures
      break

      case 'match_the_words':
        dataForCreate.data = matchTheWords
      break

      case 'true_false':
        dataForCreate.data = trueFalse
      break

      case 'notify': {
        let notifyTextHtml = editorReplaceNewLine(draftToHtml(convertToRaw(notifyTextEditorState.getCurrentContent())))

        dataForCreate.data = {
          text: notifyTextHtml,
          color: notifyColor
        }
      }
      break

      case 'external_link':
        dataForCreate.data = {
          externalLink: externalLinkUrl
        }
      break

      case 'wordwall_integration': 
        dataForCreate.data = {
          wordwallUrl: wordwallUrl
        }
      break

      case 'streamable': 
        dataForCreate.data = {
          streamableUrl: streamableLink
        }
      break

      case 'figma': 
        dataForCreate.data = {
          figmaUrl: figmaLink
        }
      break

      case 'quizlet_integration':
        dataForCreate.data = {
          quizletLink: quizletLink.includes('/embed') ? quizletLink : `${quizletLink}/embed`.replace('//', '/')
        }
      break

      case 'learningapps_integration':
        dataForCreate.data = {
          learningappsLink: learningAppsLink
        }
      break

      case 'miro_integration':
        dataForCreate.data = {
          miroLink: miroLink
        }
      break

      case 'voice_recording':
        dataForCreate.data = {
          text: voiceRecordingText,
          duration: voiceRecordingDuration
        }
      break

      case 'test':
        dataForCreate.data = testQuestions
      break

      case 'article':
        let articleHeadingHtml = draftToHtml(convertToRaw(articleHeadingEditorState.getCurrentContent()))
        articleHeadingHtml = articleHeadingHtml && articleHeadingHtml !== '' ? articleHeadingHtml.replace(/<p.*?>/ig, '').replace(/<\/p.*?>/ig, '') : ''
        
        switch (articleType) {
          case 'article': {
            let articleTextHtml = editorReplaceNewLine(draftToHtml(convertToRaw(articleTextEditorState.getCurrentContent())))

            dataForCreate.data = {
              image: {
                content: articleImageFile,
                mime: articleImageFileMime,
                name: articleImageFileName
              },
              heading: articleHeadingHtml,
              type: articleType,
              text: articleTextHtml
            }
          }
          break

          case 'plain_text': {
            let articleTextHtml = editorReplaceNewLine(draftToHtml(convertToRaw(articleTextEditorState.getCurrentContent())))

            dataForCreate.data = {
              heading: articleHeadingHtml,
              type: articleType,
              text: articleTextHtml
            }
          }
          break

          case 'custom_text': {
            dataForCreate.data = {
              image: {
                content: articleImageFile,
                mime: articleImageFileMime,
                name: articleImageFileName
              },
              heading: articleHeadingHtml,
              type: articleType
            }
          }
          break
        }
      break
    }

    const nameHtml = draftToHtml(convertToRaw(nameEditorState.getCurrentContent()))
    dataForCreate.name = nameHtml && nameHtml !== '' ? nameHtml.replace(/<p.*?>/ig, '').replace(/<\/p.*?>/ig, '') : null

    console.log(dataForCreate)

    dispatch(createLessonExercise({
      courseId: props.lesson.courseId,
      lessonId: props.lesson.id,
      sectionId: props.section,
      params: dataForCreate,
      reset: reset
    }))

    //reset()

    //props.closeCreateModal()
  }

  if (!selectedExerciseType) {
    return (
      <Fragment>
        <Modal isOpen={show} toggle={() => {
              reset()
              props.closeCreateModal()
            }} className='modal-dialog-centered modal-lg'>
          <ModalHeader
            className='bg-transparent'
            toggle={() => {
              reset()
              props.closeCreateModal()
            }}
          ></ModalHeader>
          <ModalBody className='px-sm-5 mx-50 pb-5'>
            <div className='text-center mb-2'>
              <h1 className='mb-1'>Створення нової вправи</h1>
            </div>

            <Row>
              <Col xl='6' md='6'>
                <Card
                  className='text-black border-0'
                  onClick={() => {
                    setSelectedExerciseType('image')
                  }}
                >
                  <CardImg bottom src={imageExerciseImg} alt='card-overlay' />
                  <CardImgOverlay className='d-flex flex-column justify-content-end card-img-overlay-shadow'>
                    <CardTitle className='text-black mb-0' tag='h6'>
                      Ілюстрація
                    </CardTitle>
                  </CardImgOverlay>
                  
                  
                </Card>
              </Col>
              <Col xl='6' md='6'>
                <Card
                  className='text-black border-0'
                  onClick={() => {
                    setSelectedExerciseType('image_set')
                  }}
                >
                  <CardImg bottom src={imageSetExerciseImg} alt='card-overlay' />
                  <CardImgOverlay className='d-flex flex-column justify-content-end card-img-overlay-shadow'>
                    <CardTitle className='text-black mb-0' tag='h6'>
                      Сет картинок
                    </CardTitle>
                  </CardImgOverlay>
                  
                  
                </Card>
              </Col>
              <Col xl='6' md='6'>
                <Card
                  className='text-black border-0'
                  onClick={() => {
                    setSelectedExerciseType('gif')
                  }}
                >
                  <CardImg bottom src={gifExerciseImg} alt='card-overlay' />
                  <CardImgOverlay className='d-flex flex-column justify-content-end card-img-overlay-shadow'>
                    <CardTitle className='text-black mb-0' tag='h6'>
                      GIF
                    </CardTitle>
                  </CardImgOverlay>
                </Card>
              </Col>
              <Col xl='6' md='6'>
                <Card
                  className='text-black border-0'
                  onClick={() => {
                    setSelectedExerciseType('video')
                  }}
                >
                  <CardImg bottom src={videoExerciseImg} alt='card-overlay' />
                  <CardImgOverlay className='d-flex flex-column justify-content-end card-img-overlay-shadow'>
                    <CardTitle className='text-black mb-0' tag='h6'>
                      Відео
                    </CardTitle>
                  </CardImgOverlay>
                </Card>
              </Col>
              <Col xl='6' md='6'>
                <Card
                  className='text-black border-0'
                  onClick={() => {
                    setSelectedExerciseType('audio')
                  }}
                >
                  <CardImg bottom src={audioExerciseImg} alt='card-overlay' />
                  <CardImgOverlay className='d-flex flex-column justify-content-end card-img-overlay-shadow'>
                    <CardTitle className='text-black mb-0' tag='h6'>
                      Аудіо файл
                    </CardTitle>
                  </CardImgOverlay>
                </Card>
              </Col>
              <Col xl='6' md='6'>
                <Card
                  className='text-black border-0'
                  onClick={() => {
                    setSelectedExerciseType('article')
                  }}
                >
                  <CardImg bottom src={articleExerciseImg} alt='card-overlay' />
                  <CardImgOverlay className='d-flex flex-column justify-content-end card-img-overlay-shadow'>
                    <CardTitle className='text-black mb-0' tag='h6'>
                      Стаття, текст або написання
                    </CardTitle>
                  </CardImgOverlay>
                </Card>
              </Col>
              <Col xl='6' md='6'>
                <Card
                  className='text-black border-0'
                  onClick={() => {
                    setSelectedExerciseType('fill_in_gaps_from_box')
                  }}
                >
                  <CardImg bottom src={fillInGapsFromBoxExerciseImg} alt='card-overlay' />
                  <CardImgOverlay className='d-flex flex-column justify-content-end card-img-overlay-shadow'>
                    <CardTitle className='text-black mb-0' tag='h6'>
                      Вставити слово зі списку
                    </CardTitle>
                  </CardImgOverlay>
                </Card>
              </Col>
              <Col xl='6' md='6'>
                <Card
                  className='text-black border-0'
                  onClick={() => {
                    setSelectedExerciseType('fill_in_gaps')
                  }}
                >
                  <CardImg bottom src={fillInGapsExerciseImg} alt='card-overlay' />
                  <CardImgOverlay className='d-flex flex-column justify-content-end card-img-overlay-shadow'>
                    <CardTitle className='text-black mb-0' tag='h6'>
                      Вставити пропущено слово
                    </CardTitle>
                  </CardImgOverlay>
                </Card>
              </Col>
              <Col xl='6' md='6'>
                <Card
                  className='text-black border-0'
                  onClick={() => {
                    setSelectedExerciseType('sort_into_columns')
                  }}
                >
                  <CardImg bottom src={sortIntoColumnsExerciseImg} alt='card-overlay' />
                  <CardImgOverlay className='d-flex flex-column justify-content-end card-img-overlay-shadow'>
                    <CardTitle className='text-black mb-0' tag='h6'>
                      Розподілити слова по колонках
                    </CardTitle>
                  </CardImgOverlay>
                </Card>
              </Col>
              <Col xl='6' md='6'>
                <Card
                  className='text-black border-0'
                  onClick={() => {
                    setSelectedExerciseType('label_the_pictures')
                  }}
                >
                  <CardImg bottom src={labelThePicturesExerciseImg} alt='card-overlay' />
                  <CardImgOverlay className='d-flex flex-column justify-content-end card-img-overlay-shadow'>
                    <CardTitle className='text-black mb-0' tag='h6'>
                      Картинки та слова
                    </CardTitle>
                  </CardImgOverlay>
                </Card>
              </Col>
              <Col xl='6' md='6'>
                <Card
                  className='text-black border-0'
                  onClick={() => {
                    setSelectedExerciseType('word_order')
                  }}
                >
                  <CardImg bottom src={wordOrderExerciseImg} alt='card-overlay' />
                  <CardImgOverlay className='d-flex flex-column justify-content-end card-img-overlay-shadow'>
                    <CardTitle className='text-black mb-0' tag='h6'>
                      Порядок слів
                    </CardTitle>
                  </CardImgOverlay>
                </Card>
              </Col>
              <Col xl='6' md='6'>
                <Card
                  className='text-black border-0'
                  onClick={() => {
                    setSelectedExerciseType('match_the_words')
                  }}
                >
                  <CardImg bottom src={matchTheWordsExerciseImg} alt='card-overlay' />
                  <CardImgOverlay className='d-flex flex-column justify-content-end card-img-overlay-shadow'>
                    <CardTitle className='text-black mb-0' tag='h6'>
                      Поєднати слова
                    </CardTitle>
                  </CardImgOverlay>
                </Card>
              </Col>
              <Col xl='6' md='6'>
                <Card
                  className='text-black border-0'
                  onClick={() => {
                    setSelectedExerciseType('choose_correct_option')
                  }}
                >
                  <CardImg bottom src={chooseCorrectOptionExerciseImg} alt='card-overlay' />
                  <CardImgOverlay className='d-flex flex-column justify-content-end card-img-overlay-shadow'>
                    <CardTitle className='text-black mb-0' tag='h6'>
                      Обрати правильний варіант
                    </CardTitle>
                  </CardImgOverlay>
                </Card>
              </Col>
              <Col xl='6' md='6'>
                <Card
                  className='text-black border-0'
                  onClick={() => {
                    setSelectedExerciseType('true_false')
                  }}
                >
                  <CardImg bottom src={trueFalseExerciseImg} alt='card-overlay' />
                  <CardImgOverlay className='d-flex flex-column justify-content-end card-img-overlay-shadow'>
                    <CardTitle className='text-black mb-0' tag='h6'>
                      Правда або ні?
                    </CardTitle>
                  </CardImgOverlay>
                </Card>
              </Col>
              <Col xl='6' md='6'>
                <Card
                  className='text-black border-0'
                  onClick={() => {
                    setSelectedExerciseType('test')
                  }}
                >
                  <CardImg bottom src={testExerciseImg} alt='card-overlay' />
                  <CardImgOverlay className='d-flex flex-column justify-content-end card-img-overlay-shadow'>
                    <CardTitle className='text-black mb-0' tag='h6'>
                      Тест
                    </CardTitle>
                  </CardImgOverlay>
                </Card>
              </Col>
              <Col xl='6' md='6'>
                <Card
                  className='text-black border-0'
                  onClick={() => {
                    setSelectedExerciseType('sort_sentences')
                  }}
                >
                  <CardImg bottom src={sortSentencesExerciseImg} alt='card-overlay' />
                  <CardImgOverlay className='d-flex flex-column justify-content-end card-img-overlay-shadow'>
                    <CardTitle className='text-black mb-0' tag='h6'>
                      Порядок речень
                    </CardTitle>
                  </CardImgOverlay>
                </Card>
              </Col>
              <Col xl='6' md='6'>
                <Card
                  className='text-black border-0'
                  onClick={() => {
                    setSelectedExerciseType('wordlist')
                  }}
                >
                  <CardImg bottom src={wordlistExerciseImg} alt='card-overlay' />
                  <CardImgOverlay className='d-flex flex-column justify-content-end card-img-overlay-shadow'>
                    <CardTitle className='text-black mb-0' tag='h6'>
                      Список слів
                    </CardTitle>
                  </CardImgOverlay>
                </Card>
              </Col>
              <Col xl='6' md='6'>
                <Card
                  className='text-black border-0'
                  onClick={() => {
                    setSelectedExerciseType('pdf')
                  }}
                >
                  <CardImg bottom src={pdfExerciseImg} alt='card-overlay' />
                  <CardImgOverlay className='d-flex flex-column justify-content-end card-img-overlay-shadow'>
                    <CardTitle className='text-black mb-0' tag='h6'>
                      PDF з Google Drive
                    </CardTitle>
                  </CardImgOverlay>
                </Card>
              </Col>
              <Col xl='6' md='6'>
                <Card
                  className='text-black border-0'
                  onClick={() => {
                    setSelectedExerciseType('notify')
                  }}
                >
                  <CardImg bottom src={notifyExerciseImg} alt='card-overlay' />
                  <CardImgOverlay className='d-flex flex-column justify-content-end card-img-overlay-shadow'>
                    <CardTitle className='text-black mb-0' tag='h6'>
                      Підказка для вчителя
                    </CardTitle>
                  </CardImgOverlay>
                </Card>
              </Col>
              <Col xl='6' md='6'>
                <Card
                  className='text-black border-0'
                  onClick={() => {
                    setSelectedExerciseType('voice_recording')
                  }}
                >
                  <CardImg bottom src={voiceRecordingExerciseImg} alt='card-overlay' />
                  <CardImgOverlay className='d-flex flex-column justify-content-end card-img-overlay-shadow'>
                    <CardTitle className='text-black mb-0' tag='h6'>
                      Запис аудіо
                    </CardTitle>
                  </CardImgOverlay>
                </Card>
              </Col>
              <Col xl='6' md='6'>
                <Card
                  className='text-black border-0'
                  onClick={() => {
                    setSelectedExerciseType('external_link')
                  }}
                >
                  <CardImg bottom src={externalLinkExerciseImg} alt='card-overlay' />
                  <CardImgOverlay className='d-flex flex-column justify-content-end card-img-overlay-shadow'>
                    <CardTitle className='text-black mb-0' tag='h6'>
                      Зовнішнє посилання
                    </CardTitle>
                  </CardImgOverlay>
                </Card>
              </Col>
              <Col xl='6' md='6'>
                <Card
                  className='text-black border-0'
                  onClick={() => {
                    setSelectedExerciseType('wordwall_integration')
                  }}
                >
                  <CardImg bottom src={wordwallExerciseImg} alt='card-overlay' />
                  <CardImgOverlay className='d-flex flex-column justify-content-end card-img-overlay-shadow'>
                    <CardTitle className='text-black mb-0' tag='h6'>
                      Wordwall.net
                    </CardTitle>
                  </CardImgOverlay>
                </Card>
              </Col>
              <Col xl='6' md='6'>
                <Card
                  className='text-black border-0'
                  onClick={() => {
                    setSelectedExerciseType('streamable')
                  }}
                >
                  <CardImg bottom src={streamableExerciseImg} alt='card-overlay' />
                  <CardImgOverlay className='d-flex flex-column justify-content-end card-img-overlay-shadow'>
                    <CardTitle className='text-black mb-0' tag='h6'>
                      Streamable.io
                    </CardTitle>
                  </CardImgOverlay>
                </Card>
              </Col>
              <Col xl='6' md='6'>
                <Card
                  className='text-black border-0'
                  onClick={() => {
                    setSelectedExerciseType('quizlet_integration')
                  }}
                >
                  <CardImg bottom src={quizletExerciseImg} alt='card-overlay' />
                  <CardImgOverlay className='d-flex flex-column justify-content-end card-img-overlay-shadow'>
                    <CardTitle className='text-black mb-0' tag='h6'>
                      Quizlet.com
                    </CardTitle>
                  </CardImgOverlay>
                </Card>
              </Col>
              <Col xl='6' md='6'>
                <Card
                  className='text-black border-0'
                  onClick={() => {
                    setSelectedExerciseType('learningapps_integration')
                  }}
                >
                  <CardImg bottom src={learningappsExerciseImg} alt='card-overlay' />
                  <CardImgOverlay className='d-flex flex-column justify-content-end card-img-overlay-shadow'>
                    <CardTitle className='text-black mb-0' tag='h6'>
                      LearningApps.org
                    </CardTitle>
                  </CardImgOverlay>
                </Card>
              </Col>
              <Col xl='6' md='6'>
                <Card
                  className='text-black border-0'
                  onClick={() => {
                    setSelectedExerciseType('miro_integration')
                  }}
                >
                  <CardImg bottom src={miroExerciseImg} alt='card-overlay' />
                  <CardImgOverlay className='d-flex flex-column justify-content-end card-img-overlay-shadow'>
                    <CardTitle className='text-black mb-0' tag='h6'>
                      Miro.com
                    </CardTitle>
                  </CardImgOverlay>
                </Card>
              </Col>
              <Col xl='6' md='6'>
                <Card
                  className='text-black border-0'
                  onClick={() => {
                    setSelectedExerciseType('figma')
                  }}
                >
                  <CardImg bottom src={figmaExerciseImg} alt='card-overlay' />
                  <CardImgOverlay className='d-flex flex-column justify-content-end card-img-overlay-shadow'>
                    <CardTitle className='text-black mb-0' tag='h6'>
                      FigJam
                    </CardTitle>
                  </CardImgOverlay>
                </Card>
              </Col>
            </Row>
          </ModalBody>
        </Modal>
      </Fragment>
    )
  }

  

  return (
    <Fragment>
      <Modal backdrop="static" isOpen={show} toggle={() => {
            reset()
            props.closeCreateModal()
          }} className='modal-dialog-centered modal-lg'>
        <ModalHeader
          className='bg-transparent'
          toggle={() => {
            reset()
            props.closeCreateModal()
          }}
        ></ModalHeader>
        <ModalBody className='px-sm-5 mx-50 pb-5'>
          <div className='text-center mb-2'>
            <h1 className='mb-1'>Створення нової вправи</h1>
          </div>
          
          <Row tag='form' className='gy-1 pt-75' onSubmit={handleSubmit(onSubmit)}>
            <Col xs={12}>
              <Label className='form-label' for='username'>
                Інструкції:
              </Label>

              <Editor
                editorState={nameEditorState}
                onEditorStateChange={data => setNameEditorState(data)}
                toolbar={{
                  options: ['inline', 'history', 'colorPicker'],
                  inline: {
                    options: ['bold', 'italic', 'underline', 'strikethrough'],
                  },
                  blockType: {
                    inDropdown: false,
                    options: ['Normal'],
                  },
                  colorPicker: {
                    className: undefined,
                    component: undefined,
                    popupClassName: undefined,
                    colors: ['rgb(97,189,109)', 'rgb(26,188,156)', 'rgb(84,172,210)', 'rgb(44,130,201)',
                      'rgb(147,101,184)', 'rgb(71,85,119)', 'rgb(204,204,204)', 'rgb(65,168,95)', 'rgb(0,168,133)',
                      'rgb(61,142,185)', 'rgb(41,105,176)', 'rgb(85,57,130)', 'rgb(40,50,78)', 'rgb(0,0,0)',
                      'rgb(247,218,100)', 'rgb(251,160,38)', 'rgb(235,107,86)', 'rgb(226,80,65)', 'rgb(163,143,132)',
                      'rgb(239,239,239)', 'rgb(255,255,255)', 'rgb(250,197,28)', 'rgb(243,121,52)', 'rgb(209,72,65)',
                      'rgb(184,49,47)', 'rgb(124,112,107)', 'rgb(209,213,216)', 'rgba(250, 105, 106, 1))'],
                  }
                }}
              />
            </Col>
            <Col xs={12}>
              <Label className='form-label' for='type'>
                Тип вправи:
              </Label>
              <div onClick={() => setSelectedExerciseType(null)}>
                <Select
                  id='type'
                  isClearable={false}
                  className='react-select'
                  classNamePrefix='select'
                  options={exerciseTypeOptions}
                  theme={selectThemeColors}
                  defaultValue={exerciseTypeOptions[0]}
                  value={exerciseTypeOptions.find(o => o.value === selectedExerciseType)}
                  onChange={(data) => {
                    setSelectedExerciseType(data.value)
                  }}
                  isDisabled={true}
                />
              </div>
              
            </Col>

            {selectedExerciseType === 'image' && (
              <Col xs={12}>
                <Label className='form-label' for='imageFile'>
                  Картинка:
                </Label>
                <Input id='imageFile' type="file" accept='image/*' ref={imageFileInputRef} onChange={onChangeImageFileInput} invalid={errors.imageFile && true} />
                {errors.imageFile && <FormFeedback>Поле заповнено невірно</FormFeedback>}
              </Col>
            )}

            {selectedExerciseType === 'image_set' && (
              <Col xs={12}>
                <div {...getRootProps({ className: 'dropzone' })}>
                  <input {...getInputProps()} />
                  <div className='d-flex align-items-center justify-content-center flex-column'>
                    <DownloadCloud size={64} />
                    
                    <p className='text-secondary'>
                    Перенесіть файли сюди або клікніть{' '}
                      <a href='/' onClick={e => e.preventDefault()}>
                        обрати
                      </a>{' '}
                      для завантаження
                    </p>
                  </div>
                </div>
                {imageSetFiles.length ? (
                  <Fragment>
                    <ListGroup className='my-2'>{fileList}</ListGroup>
                  </Fragment>
                ) : null}
              </Col>
            )}

            {selectedExerciseType === 'test' && (
              <Col xs={12}>
                <Label className='form-label'  for='test'>
                Питання та відповіді: <HelpCircle id="testTooltip" size={16} />
                  <UncontrolledTooltip placement='top' target='testTooltip'>
                    Напишіть питання і відповіді. Визначте правильні відповіді галочками.
                  </UncontrolledTooltip>
                </Label>

                {
                  testQuestions.map((tq, tqIndex, tqArray) => {
                    return (
                      <Row className='justify-content-between align-items-center'>
                        <Col md={tqArray.length > 1 ? 10 : 12} className='mb-md-0 mt-1'>
                          <Input
                            name={`test-question-${tq.index}`}
                            type='text'
                            id={`test-question-${tq.index}`}
                            placeholder=''
                            onChange={(e) => {
                              changeTestQuestionText(tq.index, e.target.value)
                            }}
                            value={tq.text}
                            className='mb-2'
                          />
                        </Col>

                        {
                          tqArray.length > 1 && (
                            <Col md={2}>
                              <Button color='danger' className='text-nowrap mb-1' onClick={() => removeTestQuestion(tq.index)} outline>
                                <X size={14} />
                              </Button>
                            </Col>
                          )
                        }

                        <Col md={10}>
                          <Label className='form-label'  for='test'>Відповіді:</Label>
                          {tq.answers.map((answer, answerIndex, answerArr) => {

                            return (
                              
                                
                                <Row className='justify-content-between align-items-center'>
                                  <Col md={1}>
                                  <div className='form-check form-check-inline mt-1'>
                                    <Input
                                      type='checkbox'
                                      id={`test-question-answer-is-correct-${answer.index}`}
                                      onChange={(e) => {
                                        changeTestQuestionAnswerCorrect(tq.index, answer.index, e.target.checked)
                                      }}
                                    />
                                  </div>
                                  </Col>
                                  <Col md={answerArr.length > 2 ? 9 : 11} className='mb-md-0 mt-1'>
                                    <Input
                                      type='text'
                                      id={`test-question-answer-${answer.index}`}
                                      placeholder=''
                                      onChange={(e) => {
                                        changeTestQuestionAnswerText(tq.index, answer.index, e.target.value)
                                      }}
                                      value={answer.answer}
                                    />
                                  </Col>
                                  {
                                    answerArr.length > 2 && (
                                      <Col md={2}>
                                        <Button color='danger' className='text-nowrap mt-1' onClick={() => removeTestQuestionAnswer(tq.index, answer.index)} outline>
                                          <X size={14} />
                                        </Button>
                                      </Col>
                                    )
                                  }
                                </Row>
                            );
                          })}
                          <Row className='justify-content-between align-items-center mt-1' style={{
                            margin: 'auto',
                            width: '50%'
                          }}>
                            <Col sm={12}>
                              <Button className='btn-icon' color='primary' onClick={() => addTestQuestionAnswer(tq.index)}>
                                <Plus size={14} />
                                <span className='align-middle ms-25'>Додати відповідь</span>
                              </Button>
                            </Col>
                          </Row>
                        </Col>
                          
                        <Col sm={12}>
                          <hr />
                        </Col>
                      </Row>
                    )
                  })
                }

                <Row>
                  <Col sm={12}>
                    <Button className='btn-icon' color='primary' onClick={() => addTestQuestion()}>
                      <Plus size={14} />
                      <span className='align-middle ms-25'>Додати запитання</span>
                    </Button>
                  </Col>
                </Row>
              </Col>
            )}

            {selectedExerciseType === 'true_false' && (
              <Col xs={12}>
                <Label className='form-label' for='true-false'>
                  Твердження: <HelpCircle id="true-false" size={16} />
                  <UncontrolledTooltip placement='top' target='true-false'>
                    Додайте затвердження і відзначте правильний статус: правильно, неправильно.
                  </UncontrolledTooltip>
                </Label>

                {
                  trueFalse.map((tf, tfIndex, tfArray) => {
                    return (
                      <Row className='justify-content-between align-items-center'>
                        <Col md={12} className='row mb-md-0 mt-2'>
                          <Col md={4}>
                            <Select
                              id='type'
                              isClearable={false}
                              className='react-select'
                              classNamePrefix='select'
                              options={trueFalseSelectOptions}
                              theme={selectThemeColors}
                              defaultValue={trueFalseSelectOptions[0]}
                              value={trueFalseSelectOptions.find((tfso) => parseInt(tfso.value) === parseInt(tf.state))}
                              onChange={(data) => {
                                changeTrueFalse(tf.index, 'state', data.value)
                              }}
                            />
                          </Col>
                          <Col md={tfArray.length > 1 ? 6 : 8}>
                            <Input
                              type='text'
                              id={`true-false-${tf.index}`}
                              placeholder=''
                              onChange={(e) => {
                                changeTrueFalse(tf.index, 'sentence', e.target.value)
                              }}
                              value={tf.sentence}
                            />
                          </Col>
                            

                          {
                            tfArray.length > 1 && (
                              <Col md={2}>
                                <Button color='danger' className='text-nowrap mb-1' onClick={() => removeTrueFalse(tf.index)} outline>
                                  <X size={14} />
                                </Button>
                              </Col>
                            )
                          }
                        </Col>
                      </Row>
                    )
                  })
                }

                <Row className='mt-2'>
                  <Col sm={12}>
                    <Button className='btn-icon' color='primary' onClick={() => addTrueFalse()}>
                      <Plus size={14} />
                      <span className='align-middle ms-25'>Додати твердження</span>
                    </Button>
                  </Col>
                </Row>
              </Col>
            )}

            {selectedExerciseType === 'match_the_words' && (
              <Col xs={12}>
                <Label className='form-label' for='match-the-words'>
                Слова для зіставлення: <HelpCircle id="match-the-words" size={16} />
                  <UncontrolledTooltip placement='top' target='match-the-words'>
                    Напишіть початок і кінець фрази (або пари слів) в одному рядку. Після збереження вони автоматично перемішуються.
                  </UncontrolledTooltip>
                </Label>

                {
                  matchTheWords.map((mtw, mtwIndex, mtwArray) => {
                    return (
                      <Row className='justify-content-between align-items-center'>
                        <Col md={mtwArray.length > 2 ? 10 : 12} className='row mb-md-0 mt-2'>
                            <Col md={mtwArray.length > 2 ? 5 : 6}>
                              <Input
                                type='text'
                                id={`match-the-words-left-${mtw.index}`}
                                placeholder=''
                                onChange={(e) => {
                                  changeMatchTheWords(mtw.index, 'left', e.target.value)
                                }}
                                value={mtw.words.left}
                                
                              />
                              </Col>
                              <Col md={mtwArray.length > 2 ? 5 : 6}>
                                <Input
                                  type='text'
                                  id={`match-the-words-right-${mtw.index}`}
                                  placeholder=''
                                  onChange={(e) => {
                                    changeMatchTheWords(mtw.index, 'right', e.target.value)
                                  }}
                                  value={mtw.words.right}
                                  
                                />
                              </Col>
                            

                        {
                          mtwArray.length > 2 && (
                            <Col md={2}>
                              <Button color='danger' className='text-nowrap mb-1' onClick={() => removeMatchTheWords(mtw.index)} outline>
                                <X size={14} />
                              </Button>
                            </Col>
                          )
                        }
                        </Col>
                      </Row>
                    )
                  })
                }

                <Row className='mt-2'>
                  <Col sm={12}>
                    <Button className='btn-icon' color='primary' onClick={() => addMatchTheWords()}>
                      <Plus size={14} />
                      <span className='align-middle ms-25'>Додати співвідношення</span>
                    </Button>
                  </Col>
                </Row>
              </Col>
            )}

            {selectedExerciseType === 'gif' && (
              <Col xs={12}>
                <Label className='form-label' for='gifFile'>
                  GIF:
                </Label>
                <Controller
                  name='gifFile'
                  control={control}
                  render={({ field }) => (
                    <Input {...field} id='gifFile' type="file" accept='image/*' ref={gifFileInputRef} onChange={onChangeGifFileInput} invalid={errors.gifFile && true} />
                  )}
                />
                {errors.gifFile && <FormFeedback>Поле заповнено невірно</FormFeedback>}
              </Col>
            )}

            {selectedExerciseType === 'notify' && (
              <Fragment>
                <Col xs={12}>
                  <Label className='form-label' for='gifFile'>
                    Колір:
                  </Label>
                  <div className='demo-inline-spacing'>
                    <div className='form-check form-check-primary'>
                      <Input
                        type='radio'
                        id='radio-primary'
                        defaultChecked={true}
                        onClick={() => { setNotifyColor('primary') }}
                        checked={notifyColor === 'primary'}
                      />
                    </div>
                    <div className='form-check form-check-secondary'>
                      <Input
                        type='radio'
                        id='radio-secondary'
                        defaultChecked={false}
                        onClick={() => { setNotifyColor('secondary') }}
                        checked={notifyColor === 'secondary'}
                      />
                      
                    </div>
                    <div className='form-check form-check-success'>
                      <Input
                        type='radio' 
                        id='radio-success'
                        defaultChecked={false}
                        onClick={() => { setNotifyColor('success') }}
                        checked={notifyColor === 'success'}
                      />
                      
                    </div>
                    <div className='form-check form-check-danger'>
                      <Input
                        type='radio' 
                        id='radio-danger' 
                        defaultChecked={false}
                        onClick={() => { setNotifyColor('danger') }}
                        checked={notifyColor === 'danger'}
                      />
                      
                    </div>
                    <div className='form-check form-check-warning'>
                      <Input
                        type='radio'
                        id='radio-warning'
                        defaultChecked={false}
                        onClick={() => { setNotifyColor('warning') }}
                        checked={notifyColor === 'warning'}
                      />
                      
                    </div>
                    <div className='form-check form-check-info'>
                      <Input 
                        type='radio'
                        id='radio-info' 
                        defaultChecked={false}
                        onClick={() => { setNotifyColor('info') }}
                        checked={notifyColor === 'info'}
                      />
                    </div>
                  </div>
                </Col>
                <Col xs={12}>
                  <Label className='form-label' for='notify'>
                    Текст:
                  </Label>
                  <Editor
                    editorState={notifyTextEditorState}
                    onEditorStateChange={data => setNotifyTextEditorState(data)}
                    toolbar={{
                      options: ['inline', 'blockType', 'fontSize', 'fontFamily', 'list', 'textAlign', 'colorPicker', 'emoji', 'remove', 'history'],
                      inline: {
                        options: ['bold', 'italic', 'underline', 'strikethrough'],
                      },
                      blockType: {
                        inDropdown: false,
                        options: ['Normal'],
                      },
                      fontFamily: {
                        options: ['Montserrat'],
                        className: undefined,
                        component: undefined,
                        dropdownClassName: undefined,
                      },
                      colorPicker: {
                        className: undefined,
                        component: undefined,
                        popupClassName: undefined,
                        colors: ['rgb(97,189,109)', 'rgb(26,188,156)', 'rgb(84,172,210)', 'rgb(44,130,201)',
                          'rgb(147,101,184)', 'rgb(71,85,119)', 'rgb(204,204,204)', 'rgb(65,168,95)', 'rgb(0,168,133)',
                          'rgb(61,142,185)', 'rgb(41,105,176)', 'rgb(85,57,130)', 'rgb(40,50,78)', 'rgb(0,0,0)',
                          'rgb(247,218,100)', 'rgb(251,160,38)', 'rgb(235,107,86)', 'rgb(226,80,65)', 'rgb(163,143,132)',
                          'rgb(239,239,239)', 'rgb(255,255,255)', 'rgb(250,197,28)', 'rgb(243,121,52)', 'rgb(209,72,65)',
                          'rgb(184,49,47)', 'rgb(124,112,107)', 'rgb(209,213,216)', 'rgba(250, 105, 106, 1))'],
                      }
                    }}
                  />
                  {/* <Controller
                    name='notify'
                    control={control}
                    render={({ field }) => (
                      <Input {...field} onChange={(e) => setNotifyText(e.target.value)} type='textarea' id='notify' rows='5' placeholder='Введіть текст підказки' invalid={errors.notify && true} />
                    )}
                  />
                  {errors.gifFile && <FormFeedback>Поле заповнено невірно</FormFeedback>} */}
                </Col>
              </Fragment>
              
            )}

            {selectedExerciseType === 'fill_in_gaps_from_box' && (
              <Col xs={12}>
                <Label className='form-label'  for='fillInGapsFromBox'>
                  Текст вправи: <HelpCircle id="fillInGapsFromBoxTooltip" size={16} />
                  <UncontrolledTooltip placement='top' target='fillInGapsFromBoxTooltip'>
                    Напишіть текст. Слова і фрази, які потрібно заповнити, укладіть в квадратні дужки.
                    <br />
                    <br />
                    <b>Приклад:</b>
                    <br />
                    I like [walking] in the park in the morning
                  </UncontrolledTooltip>
                </Label>
                <Editor
                  editorState={fillInGapsTextFromTheBoxEditorState}
                  onEditorStateChange={data => setFillInGapsTextFromTheBoxEditorState(data)}
                  toolbar={{
                    options: ['inline', 'blockType', 'fontSize', 'fontFamily', 'list', 'textAlign', 'colorPicker', 'emoji', 'remove', 'history'],
                    inline: {
                      options: ['bold', 'italic', 'underline', 'strikethrough'],
                    },
                    blockType: {
                      inDropdown: false,
                      options: ['Normal'],
                    },
                    fontFamily: {
                      options: ['Montserrat'],
                      className: undefined,
                      component: undefined,
                      dropdownClassName: undefined,
                    },
                    colorPicker: {
                      className: undefined,
                      component: undefined,
                      popupClassName: undefined,
                      colors: ['rgb(97,189,109)', 'rgb(26,188,156)', 'rgb(84,172,210)', 'rgb(44,130,201)',
                        'rgb(147,101,184)', 'rgb(71,85,119)', 'rgb(204,204,204)', 'rgb(65,168,95)', 'rgb(0,168,133)',
                        'rgb(61,142,185)', 'rgb(41,105,176)', 'rgb(85,57,130)', 'rgb(40,50,78)', 'rgb(0,0,0)',
                        'rgb(247,218,100)', 'rgb(251,160,38)', 'rgb(235,107,86)', 'rgb(226,80,65)', 'rgb(163,143,132)',
                        'rgb(239,239,239)', 'rgb(255,255,255)', 'rgb(250,197,28)', 'rgb(243,121,52)', 'rgb(209,72,65)',
                        'rgb(184,49,47)', 'rgb(124,112,107)', 'rgb(209,213,216)', 'rgba(250, 105, 106, 1))'],
                    }
                  }}
                />
              </Col>
            )}

            {selectedExerciseType === 'fill_in_gaps' && (
              <Col xs={12}>
                <Label className='form-label'  for='fillInGaps'>
                  Текст вправи: <HelpCircle id="fillInGapsTooltip" size={16} />
                  <UncontrolledTooltip placement='top' target='fillInGapsTooltip'>
                    Напишіть текст. Слова і фрази, які потрібно заповнити, укладіть в квадратні дужки.
                    <br />
                    <br />
                    <b>Приклад:</b>
                    <br />
                    I like [walking] in the park in the morning
                  </UncontrolledTooltip>
                </Label>
                <Editor
                  editorState={fillInGapsTextEditorState}
                  onEditorStateChange={data => setFillInGapsTextEditorState(data)}
                  toolbar={{
                    options: ['inline', 'blockType', 'fontSize', 'fontFamily', 'list', 'textAlign', 'colorPicker', 'emoji', 'remove', 'history'],
                    inline: {
                      options: ['bold', 'italic', 'underline', 'strikethrough'],
                    },
                    blockType: {
                      inDropdown: false,
                      options: ['Normal'],
                    },
                    fontFamily: {
                      options: ['Montserrat'],
                      className: undefined,
                      component: undefined,
                      dropdownClassName: undefined,
                    },
                    colorPicker: {
                      className: undefined,
                      component: undefined,
                      popupClassName: undefined,
                      colors: ['rgb(97,189,109)', 'rgb(26,188,156)', 'rgb(84,172,210)', 'rgb(44,130,201)',
                        'rgb(147,101,184)', 'rgb(71,85,119)', 'rgb(204,204,204)', 'rgb(65,168,95)', 'rgb(0,168,133)',
                        'rgb(61,142,185)', 'rgb(41,105,176)', 'rgb(85,57,130)', 'rgb(40,50,78)', 'rgb(0,0,0)',
                        'rgb(247,218,100)', 'rgb(251,160,38)', 'rgb(235,107,86)', 'rgb(226,80,65)', 'rgb(163,143,132)',
                        'rgb(239,239,239)', 'rgb(255,255,255)', 'rgb(250,197,28)', 'rgb(243,121,52)', 'rgb(209,72,65)',
                        'rgb(184,49,47)', 'rgb(124,112,107)', 'rgb(209,213,216)', 'rgba(250, 105, 106, 1))'],
                    }
                  }}
                />
              </Col>
            )}

            {selectedExerciseType === 'choose_correct_option' && (
              <Col xs={12}>
                <Label className='form-label'  for='chooseOption'>
                  Текст вправи: <HelpCircle id="chooseOptionTooltip" size={16} />
                  <UncontrolledTooltip placement='top' target='chooseOptionTooltip'>
                    Запишіть варіанти відповіді в квадратних дужках і відзначте правильний варіант зірочкою *.
                    <br />
                    <br />
                    <b>Приклад:</b>
                    <br />
                    They [is/are/was/were*] on holiday yesterday.
                  </UncontrolledTooltip>
                </Label>
                <Editor
                  editorState={chooseCorrectOptionTextEditorState}
                  onEditorStateChange={data => setChooseCorrectOptionTextEditorState(data)}
                  toolbar={{
                    options: ['inline', 'blockType', 'fontSize', 'fontFamily', 'list', 'textAlign', 'colorPicker', 'emoji', 'remove', 'history'],
                    inline: {
                      options: ['bold', 'italic', 'underline', 'strikethrough'],
                    },
                    fontFamily: {
                      options: ['Montserrat'],
                      className: undefined,
                      component: undefined,
                      dropdownClassName: undefined,
                    },
                    blockType: {
                      inDropdown: false,
                      options: ['Normal'],
                    },
                    colorPicker: {
                      className: undefined,
                      component: undefined,
                      popupClassName: undefined,
                      colors: ['rgb(97,189,109)', 'rgb(26,188,156)', 'rgb(84,172,210)', 'rgb(44,130,201)',
                        'rgb(147,101,184)', 'rgb(71,85,119)', 'rgb(204,204,204)', 'rgb(65,168,95)', 'rgb(0,168,133)',
                        'rgb(61,142,185)', 'rgb(41,105,176)', 'rgb(85,57,130)', 'rgb(40,50,78)', 'rgb(0,0,0)',
                        'rgb(247,218,100)', 'rgb(251,160,38)', 'rgb(235,107,86)', 'rgb(226,80,65)', 'rgb(163,143,132)',
                        'rgb(239,239,239)', 'rgb(255,255,255)', 'rgb(250,197,28)', 'rgb(243,121,52)', 'rgb(209,72,65)',
                        'rgb(184,49,47)', 'rgb(124,112,107)', 'rgb(209,213,216)', 'rgba(250, 105, 106, 1))'],
                    }
                  }}
                />
              </Col>
            )}

            {selectedExerciseType === 'word_order' && (
              <Col xs={12}>
                <Label className='form-label'  for='wordOrder'>
                Пропозиції: <HelpCircle id="wordOrderTooltip" size={16} />
                  <UncontrolledTooltip placement='top' target='wordOrderTooltip'>
                    Напишіть пропозиції і розділіть слова слешем. Слова автоматично перемішуються після збереження.
                    <br />
                    <br />
                    <b>Пропозиції:</b>
                    <br />
                    We/moved/to/California/last/summer.
                  </UncontrolledTooltip>
                </Label>

                {
                  wordOrderPropositions.map((wp, wpIndex, wpArray) => {
                    return (
                      <Row className='justify-content-between align-items-center'>
                        <Col md={10} className='mb-md-0 mb-1'>
                          <Input
                            type='text'
                            id={`word-order-proposition-${wp.index}`}
                            placeholder='We/moved/to/California/last/summer'
                            onChange={(e) => {
                              changeWordOrderProposition(wp.index, e.target.value)
                            }}
                            value={wp.text}
                          />
                        </Col>
                        {
                          wpArray.length > 1 && (
                            <Col md={2}>
                              <Button color='danger' className='text-nowrap' onClick={() => removeWordOrderProposition(wp.index)} outline>
                                <X size={14} />
                              </Button>
                            </Col>
                          )
                        }

                        <Col sm={12}>
                          <hr />
                        </Col>
                      </Row>
                    )
                  })
                }

                <Row>
                  <Col sm={12}>
                    <Button className='btn-icon' color='primary' onClick={() => addWordOrderProposition()}>
                      <Plus size={14} />
                      <span className='align-middle ms-25'>Додати елемент</span>
                    </Button>
                  </Col>
                </Row>
              </Col>
            )}

            {selectedExerciseType === 'sort_sentences' && (
              <Col xs={12}>
                <Label className='form-label'  for='sortSentences'>Пропозиції:</Label>
                {
                  sortSentences.map((wp, wpIndex, wpArray) => {
                    return (
                      <Row className='justify-content-between align-items-center'>
                        <Col md={10} className='mb-md-0 mb-1'>
                          <Input
                            type='text'
                            id={`sort-sentences-${wp.index}`}
                            placeholder=''
                            onChange={(e) => {
                              changeSortSentences(wp.index, e.target.value)
                            }}
                            value={wp.text}
                          />
                        </Col>
                        {
                          wpArray.length > 1 && (
                            <Col md={2}>
                              <Button color='danger' className='text-nowrap' onClick={() => removeSortSentences(wp.index)} outline>
                                <X size={14} />
                              </Button>
                            </Col>
                          )
                        }

                        <Col sm={12}>
                          <hr />
                        </Col>
                      </Row>
                    )
                  })
                }

                <Row>
                  <Col sm={12}>
                    <Button className='btn-icon' color='primary' onClick={() => addSortSentences()}>
                      <Plus size={14} />
                      <span className='align-middle ms-25'>Додати елемент</span>
                    </Button>
                  </Col>
                </Row>
              </Col>
            )}

            {selectedExerciseType === 'wordlist' && (
              <Col xs={12}>
                <Label className='form-label'  for='wordlist'>Слова:</Label>
                {
                  wordlist.map((wp, wpIndex, wpArray) => {
                    return (
                      <Row className='justify-content-between align-items-center'>
                        <Col md={5} className='mb-md-0 mb-1'>
                          <Input
                            type='text'
                            id={`wordlist-word-${wp.index}`}
                            placeholder='Слово'
                            onChange={(e) => {
                              changeWordlistWord(wp.index, e.target.value)
                            }}
                            value={wp.word}
                          />
                        </Col>
                        <Col md={5} className='mb-md-0 mb-1'>
                          <Input
                            type='text'
                            id={`wordlist-translation-${wp.index}`}
                            placeholder='Переклад'
                            onChange={(e) => {
                              changeWordlistTranslation(wp.index, e.target.value)
                            }}
                            value={wp.translation}
                          />
                        </Col>
                        {
                          wpArray.length > 1 && (
                            <Col md={2}>
                              <Button color='danger' className='text-nowrap' onClick={() => removeWordlist(wp.index)} outline>
                                <X size={14} />
                              </Button>
                            </Col>
                          )
                        }

                        <Col sm={12}>
                          <hr />
                        </Col>
                      </Row>
                    )
                  })
                }

                <Row>
                  <Col sm={12}>
                    <Button className='btn-icon' color='primary' onClick={() => addWordlist()}>
                      <Plus size={14} />
                      <span className='align-middle ms-25'>Додати елемент</span>
                    </Button>
                  </Col>
                </Row>
              </Col>
            )}

            {selectedExerciseType === 'sort_into_columns' && (
              <Col xs={12}>
                <Label className='form-label'  for='sortIntoColumns'>
                  Колонки та слова: <HelpCircle id="sortIntoColumnsTooltip" size={16} />
                  <UncontrolledTooltip placement='top' target='sortIntoColumnsTooltip'>
                    Напишіть пропозиції і розділіть слова слешем. Слова автоматично перемішуються після збереження.
                    <br />
                    <br />
                    <b>Пропозиції:</b>
                    <br />
                    We/moved/to/California/last/summer.
                  </UncontrolledTooltip>
                </Label>

                {
                  sortIntoColumnsPropositions.map((wp, wpIndex, wpArray) => {
                    return (
                      <Row className='justify-content-between align-items-center'>
                        <Col md={10} className='mb-md-0 mb-1'>
                          <Input
                            type='text'
                            id={`sort-into-columns-name-${wp.index}`}
                            placeholder='Назва колонки'
                            onChange={(e) => {
                              changeSortIntoColumnsPropositionName(wp.index, e.target.value)
                            }}
                            value={wp.name}
                          />
                        </Col>
                        <Col md={10} className='mt-md-1 mt-1'>
                          <Input
                            type='text'
                            id={`sort-into-columns-proposition-${wp.index}`}
                            placeholder='We/moved/to/California/last/summer'
                            onChange={(e) => {
                              changeSortIntoColumnsProposition(wp.index, e.target.value)
                            }}
                            value={wp.text}
                          />
                        </Col>
                        {
                          wpArray.length > 1 && (
                            <Col md={2}>
                              <Button color='danger' className='text-nowrap' onClick={() => removeSortIntoColumnsProposition(wp.index)} outline>
                                <X size={14} />
                              </Button>
                            </Col>
                          )
                        }

                        <Col sm={12}>
                          <hr />
                        </Col>
                      </Row>
                    )
                  })
                }

                <Row>
                  <Col sm={12}>
                    <Button className='btn-icon' color='primary' onClick={() => addSortIntoColumnsProposition()}>
                      <Plus size={14} />
                      <span className='align-middle ms-25'>Додати елемент</span>
                    </Button>
                  </Col>
                </Row>
              </Col>
            )}

            {selectedExerciseType === 'label_the_pictures' && (
              <Col xs={12}>
                {
                  labelThePictures.map((wp, wpIndex, wpArray) => {
                    return (
                      <Row className='justify-content-between align-items-center'>
                        <Col md={10} className='mb-md-0 mb-1'>
                          <Label className='form-label' for={`label-the-pictures-image-${wp.index}`}>
                            Картинка:
                          </Label>
                          <Input type="file" accept='image/*' onChange={changeLabelThePicturesImage(wp.index)} id={`label-the-pictures-image-${wp.index}`}/>
                        </Col>
                        <Col md={10} className='mt-md-1 mt-1'>
                          <Label className='form-label' for={`label-the-pictures-text-${wp.index}`}>
                            Текст:
                          </Label>
                          <Input
                            type='text'
                            id={`label-the-pictures-text-${wp.index}`}
                            placeholder='Введіть текст для картинки'
                            onChange={(e) => {
                              changeLabelThePicturesText(wp.index, e.target.value)
                            }}
                            value={wp.text}
                          />
                        </Col>
                        {
                          wpArray.length > 1 && (
                            <Col md={2}>
                              <Button color='danger' className='text-nowrap' onClick={() => removeLabelThePictures(wp.index)} outline>
                                <X size={14} />
                              </Button>
                            </Col>
                          )
                        }

                        <Col sm={12}>
                          <hr />
                        </Col>
                      </Row>
                    )
                  })
                }

                <Row>
                  <Col sm={12}>
                    <Button className='btn-icon' color='primary' onClick={() => addLabelThePictures()}>
                      <Plus size={14} />
                      <span className='align-middle ms-25'>Додати елемент</span>
                    </Button>
                  </Col>
                </Row>
              </Col>
            )}

            {selectedExerciseType === 'video' && (
              <Col xs={12}>
                <Label className='form-label'  for='video'>
                  Посилання на відео: <HelpCircle id="videoTooltip" size={16} />
                  <UncontrolledTooltip placement='top' target='videoTooltip'>
                    Вставте посилання на відео з Youtube, Google Drive або Vimeo
                  </UncontrolledTooltip>
                </Label>
                <Controller
                  name='video'
                  control={control}
                  render={({ field }) => (
                    <Input {...field} id='video' type="text" onChange={(e) => {
                      setVideoUrl(e.target.value)
                    }} invalid={errors.video && true} />
                  )}
                />
                {errors.video && <FormFeedback>Поле заповнено невірно</FormFeedback>}
              </Col>
            )}

            {selectedExerciseType === 'pdf' && (
              <Col xs={12}>
                <Label className='form-label' for='pdf'>
                  Посилання на PDF: <HelpCircle id="pdfTooltip" size={16} />
                  <UncontrolledTooltip placement='top' target='pdfTooltip'>
                    Вставте посилання на PDF з Google Drive
                  </UncontrolledTooltip>
                </Label>
                <Controller
                  name='pdf'
                  control={control}
                  render={({ field }) => (
                    <Input {...field} id='pdf' type="text" onChange={(e) => {
                      setPdfUrl(e.target.value)
                    }} invalid={errors.pdf && true} />
                  )}
                />
                {errors.pdf && <FormFeedback>Поле заповнено невірно</FormFeedback>}
              </Col>
            )}

            {selectedExerciseType === 'external_link' && (
              <Col xs={12}>
                <Label className='form-label'  for='external_link'>
                  Посилання на зовнішній ресурс:
                </Label>
                <Controller
                  name='external_link'
                  control={control}
                  render={({ field }) => (
                    <Input {...field} id='external_link' type="text" onChange={(e) => {
                      setExternalLinkUrl(e.target.value)
                    }} invalid={errors.external_link && true} />
                  )}
                />
                {errors.external_link && <FormFeedback>Поле заповнено невірно</FormFeedback>}
              </Col>
            )}

            {selectedExerciseType === 'wordwall_integration' && (
              <Col xs={12}>
                <Label className='form-label'  for='wordwall_integration'>
                  Посилання на Wordwall:
                </Label>
                <Controller
                  name='wordwall_integration'
                  control={control}
                  render={({ field }) => (
                    <Input {...field} id='wordwall_integration' type="text" onChange={(e) => {
                      setWordwallUrl(e.target.value)
                    }} invalid={errors.wordwall_integration && true} />
                  )}
                />
                {errors.wordwall_integration && <FormFeedback>Поле заповнено невірно</FormFeedback>}
              </Col>
            )}

            {selectedExerciseType === 'quizlet_integration' && (
              <Col xs={12}>
                <Label className='form-label'  for='quizlet_integration'>
                  Посилання на Quizlet:
                </Label>
                <Controller
                  name='quizlet_integration'
                  control={control}
                  render={({ field }) => (
                    <Input {...field} id='quizlet_integration' type="text" onChange={(e) => {
                      setQuizletLink(e.target.value)
                    }} invalid={errors.quizlet_integration && true} />
                  )}
                />
                {errors.quizlet_integration && <FormFeedback>Поле заповнено невірно</FormFeedback>}
              </Col>
            )}

            {selectedExerciseType === 'miro_integration' && (
              <Col xs={12}>
                <Label className='form-label'  for='miro_integration'>
                  Посилання на Miro:
                </Label>
                <Controller
                  name='miro_integration'
                  control={control}
                  render={({ field }) => (
                    <Input {...field} id='miro_integration' type="text" onChange={(e) => {
                      setMiroLink(e.target.value)
                    }} invalid={errors.miro_integration && true} />
                  )}
                />
                {errors.miro_integration && <FormFeedback>Поле заповнено невірно</FormFeedback>}
              </Col>
            )}

            {selectedExerciseType === 'figma' && (
              <Col xs={12}>
                <Label className='form-label'  for='figma'>
                  Посилання на FigJam:
                </Label>
                <Controller
                  name='figma'
                  control={control}
                  render={({ field }) => (
                    <Input {...field} id='figma' type="text" onChange={(e) => {
                      setFigmaLink(e.target.value)
                    }} invalid={errors.figma && true} />
                  )}
                />
                {errors.figma && <FormFeedback>Поле заповнено невірно</FormFeedback>}
              </Col>
            )}

            {selectedExerciseType === 'streamable' && (
              <Col xs={12}>
                <Label className='form-label'  for='streamable'>
                  Посилання на Streamable.io:
                </Label>
                <Controller
                  name='streamable'
                  control={control}
                  render={({ field }) => (
                    <Input {...field} id='streamable' type="text" onChange={(e) => {
                      setStreamableLink(e.target.value)
                    }} invalid={errors.streamable && true} />
                  )}
                />
                {errors.streamable && <FormFeedback>Поле заповнено невірно</FormFeedback>}
              </Col>
            )}

            {selectedExerciseType === 'learningapps_integration' && (
              <Col xs={12}>
                <Label className='form-label'  for='learningapps_integration'>
                  Посилання на LearningApps.org:
                </Label>
                <Controller
                  name='learningapps_integration'
                  control={control}
                  render={({ field }) => (
                    <Input {...field} id='learningapps_integration' type="text" onChange={(e) => {
                      setLearningAppsLink(e.target.value)
                    }} invalid={errors.learningapps_integration && true} />
                  )}
                />
                {errors.learningapps_integration && <FormFeedback>Поле заповнено невірно</FormFeedback>}
              </Col>
            )}

            {selectedExerciseType === 'article' && (
              <Fragment>
                <Col xs={12}>
                  <Label className='form-label' for='type'>
                    Тип вправи:
                  </Label>
                  <Select
                    id='type'
                    isClearable={false}
                    className='react-select'
                    classNamePrefix='select'
                    options={articleTypes}
                    theme={selectThemeColors}
                    defaultValue={articleTypes[0]}
                    onChange={(data) => {
                      setArticleType(data.value)
                    }}
                  />
                </Col>
                <Col xs={12}>
                  {articleType === 'article' && (
                    <Fragment>
                      <Col xs={12}>
                        <Label className='form-label' for='articleImageFile'>
                          Картинка:
                        </Label>
                        <Controller
                          name='articleImageFile'
                          control={control}
                          render={({ field }) => (
                            <Input {...field} id='articleImageFile' type="file" accept='image/*' ref={articleImageFileInputRef} onChange={onChangeArticleImageFileInput} invalid={errors.articleImageFile && true} />
                          )}
                        />
                        {errors.articleImageFile && <FormFeedback>Поле заповнено невірно</FormFeedback>}
                      </Col>
                      <Col xs={12}>
                      <Label className='form-label'  for='articleHeading'>
                        Заголовок статті:
                      </Label>
                      <Editor
                        editorState={articleHeadingEditorState}
                        onEditorStateChange={data => setArticleHeadingEditorState(data)}
                        toolbar={{
                          options: ['inline', 'history'],
                          inline: {
                            options: ['bold', 'italic', 'underline', 'strikethrough'],
                          },
                          fontFamily: {
                            options: ['Montserrat'],
                            className: undefined,
                            component: undefined,
                            dropdownClassName: undefined,
                          },
                          blockType: {
                            inDropdown: false,
                            options: ['Normal'],
                          },
                          colorPicker: {
                            className: undefined,
                            component: undefined,
                            popupClassName: undefined,
                            colors: ['rgb(97,189,109)', 'rgb(26,188,156)', 'rgb(84,172,210)', 'rgb(44,130,201)',
                              'rgb(147,101,184)', 'rgb(71,85,119)', 'rgb(204,204,204)', 'rgb(65,168,95)', 'rgb(0,168,133)',
                              'rgb(61,142,185)', 'rgb(41,105,176)', 'rgb(85,57,130)', 'rgb(40,50,78)', 'rgb(0,0,0)',
                              'rgb(247,218,100)', 'rgb(251,160,38)', 'rgb(235,107,86)', 'rgb(226,80,65)', 'rgb(163,143,132)',
                              'rgb(239,239,239)', 'rgb(255,255,255)', 'rgb(250,197,28)', 'rgb(243,121,52)', 'rgb(209,72,65)',
                              'rgb(184,49,47)', 'rgb(124,112,107)', 'rgb(209,213,216)', 'rgba(250, 105, 106, 1))'],
                          }
                        }}
                      />
                      {/* <Controller
                        name='article_heading'
                        control={control}
                        render={({ field }) => (
                          <Input {...field} id='article_heading' type="text" onChange={(e) => {
                            setArticleHeading(e.target.value)
                          }} invalid={errors.article_heading && true} />
                        )}
                      />
                      {errors.article_heading && <FormFeedback>Поле заповнено невірно</FormFeedback>} */}
                      </Col>
                      <Col xs={12}>
                        <Label className='form-label' for='articleText'>
                          Текст статті:
                        </Label>
                        <Editor
                          editorState={articleTextEditorState}
                          onEditorStateChange={data => setArticleTextEditorState(data)}
                          toolbar={{
                            options: ['inline', 'blockType', 'fontSize', 'fontFamily', 'list', 'textAlign', 'colorPicker', 'emoji', 'remove', 'history'],
                            inline: {
                              options: ['bold', 'italic', 'underline', 'strikethrough'],
                            },
                            blockType: {
                              inDropdown: false,
                              options: ['Normal'],
                            },
                            fontFamily: {
                              options: ['Montserrat'],
                              className: undefined,
                              component: undefined,
                              dropdownClassName: undefined,
                            },
                            colorPicker: {
                              className: undefined,
                              component: undefined,
                              popupClassName: undefined,
                              colors: ['rgb(97,189,109)', 'rgb(26,188,156)', 'rgb(84,172,210)', 'rgb(44,130,201)',
                                'rgb(147,101,184)', 'rgb(71,85,119)', 'rgb(204,204,204)', 'rgb(65,168,95)', 'rgb(0,168,133)',
                                'rgb(61,142,185)', 'rgb(41,105,176)', 'rgb(85,57,130)', 'rgb(40,50,78)', 'rgb(0,0,0)',
                                'rgb(247,218,100)', 'rgb(251,160,38)', 'rgb(235,107,86)', 'rgb(226,80,65)', 'rgb(163,143,132)',
                                'rgb(239,239,239)', 'rgb(255,255,255)', 'rgb(250,197,28)', 'rgb(243,121,52)', 'rgb(209,72,65)',
                                'rgb(184,49,47)', 'rgb(124,112,107)', 'rgb(209,213,216)', 'rgba(250, 105, 106, 1))'],
                            }
                          }}
                        />
                        {/* <Controller
                          name='articleText'
                          control={control}
                          render={({ field }) => (
                            <Input {...field} onChange={(e) => setArticleText(e.target.value)} type='textarea' id='articleText' rows='5' placeholder='Введіть текст статті' invalid={errors.article_text && true} />
                          )}
                        />
                        {errors.article_text && <FormFeedback>Поле заповнено невірно</FormFeedback>} */}
                      </Col>
                    </Fragment>
                  )}

                  {articleType === 'plain_text' && (
                    <Fragment>
                      <Col xs={12}>
                      <Label className='form-label'  for='articleHeading'>
                        Заголовок статті:
                      </Label>
                      <Editor
                        editorState={articleHeadingEditorState}
                        onEditorStateChange={data => setArticleHeadingEditorState(data)}
                        toolbar={{
                          options: ['inline', 'history'],
                          inline: {
                            options: ['bold', 'italic', 'underline', 'strikethrough'],
                          },
                          fontFamily: {
                            options: ['Montserrat'],
                            className: undefined,
                            component: undefined,
                            dropdownClassName: undefined,
                          },
                          blockType: {
                            inDropdown: false,
                            options: ['Normal'],
                          },
                          colorPicker: {
                            className: undefined,
                            component: undefined,
                            popupClassName: undefined,
                            colors: ['rgb(97,189,109)', 'rgb(26,188,156)', 'rgb(84,172,210)', 'rgb(44,130,201)',
                              'rgb(147,101,184)', 'rgb(71,85,119)', 'rgb(204,204,204)', 'rgb(65,168,95)', 'rgb(0,168,133)',
                              'rgb(61,142,185)', 'rgb(41,105,176)', 'rgb(85,57,130)', 'rgb(40,50,78)', 'rgb(0,0,0)',
                              'rgb(247,218,100)', 'rgb(251,160,38)', 'rgb(235,107,86)', 'rgb(226,80,65)', 'rgb(163,143,132)',
                              'rgb(239,239,239)', 'rgb(255,255,255)', 'rgb(250,197,28)', 'rgb(243,121,52)', 'rgb(209,72,65)',
                              'rgb(184,49,47)', 'rgb(124,112,107)', 'rgb(209,213,216)', 'rgba(250, 105, 106, 1))'],
                          }
                        }}
                      />
                      </Col>
                      <Col xs={12}>
                        <Label className='form-label' for='articleText'>
                          Текст статті:
                        </Label>
                        <Editor
                          editorState={articleTextEditorState}
                          onEditorStateChange={data => setArticleTextEditorState(data)}
                          toolbar={{
                            options: ['inline', 'blockType', 'fontSize', 'fontFamily', 'list', 'textAlign', 'colorPicker', 'emoji', 'remove', 'history'],
                            inline: {
                              options: ['bold', 'italic', 'underline', 'strikethrough'],
                            },
                            fontFamily: {
                              options: ['Montserrat'],
                              className: undefined,
                              component: undefined,
                              dropdownClassName: undefined,
                            },
                            blockType: {
                              inDropdown: false,
                              options: ['Normal'],
                            },
                            colorPicker: {
                              className: undefined,
                              component: undefined,
                              popupClassName: undefined,
                              colors: ['rgb(97,189,109)', 'rgb(26,188,156)', 'rgb(84,172,210)', 'rgb(44,130,201)',
                                'rgb(147,101,184)', 'rgb(71,85,119)', 'rgb(204,204,204)', 'rgb(65,168,95)', 'rgb(0,168,133)',
                                'rgb(61,142,185)', 'rgb(41,105,176)', 'rgb(85,57,130)', 'rgb(40,50,78)', 'rgb(0,0,0)',
                                'rgb(247,218,100)', 'rgb(251,160,38)', 'rgb(235,107,86)', 'rgb(226,80,65)', 'rgb(163,143,132)',
                                'rgb(239,239,239)', 'rgb(255,255,255)', 'rgb(250,197,28)', 'rgb(243,121,52)', 'rgb(209,72,65)',
                                'rgb(184,49,47)', 'rgb(124,112,107)', 'rgb(209,213,216)', 'rgba(250, 105, 106, 1))'],
                            }
                          }}
                        />
                      </Col>
                    </Fragment>
                  )}

                  {articleType === 'custom_text' && (
                    <Fragment>
                      <Col xs={12}>
                        <Label className='form-label' for='articleImageFile'>
                          Картинка:
                        </Label>
                        <Controller
                          name='articleImageFile'
                          control={control}
                          render={({ field }) => (
                            <Input {...field} id='articleImageFile' type="file" accept='image/*' ref={articleImageFileInputRef} onChange={onChangeArticleImageFileInput} invalid={errors.articleImageFile && true} />
                          )}
                        />
                        {errors.articleImageFile && <FormFeedback>Поле заповнено невірно</FormFeedback>}
                      </Col>
                      <Col xs={12}>
                      <Label className='form-label'  for='articleHeading'>
                        Заголовок статті:
                      </Label>
                      <Controller
                        name='article_heading'
                        control={control}
                        render={({ field }) => (
                          <Input {...field} id='article_heading' type="text" onChange={(e) => {
                            setArticleHeading(e.target.value)
                          }} invalid={errors.article_heading && true} />
                        )}
                      />
                      {errors.article_heading && <FormFeedback>Поле заповнено невірно</FormFeedback>}
                      </Col>
                    </Fragment>
                  )}
                  
                </Col>
              </Fragment>
            )}

            {selectedExerciseType === 'audio' && (
              <Fragment>
                <Col xs={12}>
                  <Label className='form-label' for='audioType'>
                    Тип аудіо:
                  </Label>
                  <Select
                    id='audioType'
                    isClearable={false}
                    className='react-select'
                    classNamePrefix='select'
                    options={audioTypes}
                    theme={selectThemeColors}
                    defaultValue={audioTypes[0]}
                    onChange={(data) => {
                      setAudioType(data.value)
                      setAudioUrl(null)
                    }}
                  />
                </Col>

                {
                  audioType === 'file' && (
                    <Col xs={12}>
                      <Label className='form-label' for='audioFile'>
                        Файл:
                      </Label>
                      <Controller
                        name='audioFile'
                        control={control}
                        render={({ field }) => (
                          <Input {...field} id='audioFile' type="file" ref={audioFileInputRef} onChange={onChangeAudioFileInput} invalid={errors.audioFile && true} />
                        )}
                      />
                      {errors.audioFile && <FormFeedback>Поле заповнено невірно</FormFeedback>}
                    </Col>
                  )
                }

                {
                  audioType === 'google_drive' && (
                    <Col xs={12}>
                      <Label className='form-label' for='audioGoogleDrive'>
                        Embedded посилання Google Drive:
                      </Label>
                      <Input
                        type='text'
                        id={`audioGoogleDrive`}
                        placeholder='https://drive.google.com/file/d/...'
                        onChange={(e) => {
                          setAudioUrl(e.target.value)
                        }}
                        value={audioUrl}
                      />
                    </Col>
                  )
                }

                {
                  audioType === 'link' && (
                    <Col xs={12}>
                      <Label className='form-label' for='audioLink'>
                        Посилання на MP3/WAV файл:
                      </Label>
                      <Input
                        type='text'
                        id={`audioLink`}
                        placeholder='https://...'
                        onChange={(e) => {
                          setAudioUrl(e.target.value)
                        }}
                        value={audioUrl}
                      />
                    </Col>
                  )
                }

                <Col xs={12}>
                  <Label className='form-label' for='audioScript'>
                    Скрипт:
                  </Label>
                  <Editor
                    editorState={audioScriptEditorState}
                    onEditorStateChange={data => setAudioScriptEditorState(data)}
                    toolbar={{
                      options: ['inline', 'blockType', 'fontSize', 'fontFamily', 'list', 'textAlign', 'colorPicker', 'emoji', 'remove', 'history'],
                      inline: {
                        options: ['bold', 'italic', 'underline', 'strikethrough'],
                      },
                      blockType: {
                        inDropdown: false,
                        options: ['Normal'],
                      },
                      fontFamily: {
                        options: ['Montserrat'],
                        className: undefined,
                        component: undefined,
                        dropdownClassName: undefined,
                      },
                      colorPicker: {
                        className: undefined,
                        component: undefined,
                        popupClassName: undefined,
                        colors: ['rgb(97,189,109)', 'rgb(26,188,156)', 'rgb(84,172,210)', 'rgb(44,130,201)',
                          'rgb(147,101,184)', 'rgb(71,85,119)', 'rgb(204,204,204)', 'rgb(65,168,95)', 'rgb(0,168,133)',
                          'rgb(61,142,185)', 'rgb(41,105,176)', 'rgb(85,57,130)', 'rgb(40,50,78)', 'rgb(0,0,0)',
                          'rgb(247,218,100)', 'rgb(251,160,38)', 'rgb(235,107,86)', 'rgb(226,80,65)', 'rgb(163,143,132)',
                          'rgb(239,239,239)', 'rgb(255,255,255)', 'rgb(250,197,28)', 'rgb(243,121,52)', 'rgb(209,72,65)',
                          'rgb(184,49,47)', 'rgb(124,112,107)', 'rgb(209,213,216)', 'rgba(250, 105, 106, 1))'],
                      }
                    }}
                  />
                </Col>
              </Fragment>
            )}

            {selectedExerciseType === 'voice_recording' && (
              <Fragment>
                <Col xs={12}>
                  <Label className='form-label' for='voiceRecording'>
                    Опис:
                  </Label>
                  <Controller
                    name='voiceRecording'
                    control={control}
                    render={({ field }) => (
                      <Input {...field} id='voiceRecording' type="textarea" onChange={(e) => setVoiceRecordingText(e.target.value)} invalid={errors.voiceRecording && true} />
                    )}
                  />
                  {errors.voiceRecording && <FormFeedback>Поле заповнено невірно</FormFeedback>}
                </Col>
                <Col xs={12}>
                <Label className='form-label' for='type'>
                    Тривалість:
                  </Label>
                  <Select
                    id='type'
                    isClearable={false}
                    className='react-select'
                    classNamePrefix='select'
                    options={voiceRecordingDurationOptions}
                    theme={selectThemeColors}
                    defaultValue={voiceRecordingDurationOptions[0]}
                    onChange={(data) => {
                      setVoiceRecordingDuration(data.value)
                    }}
                  />
                </Col>
              </Fragment>
            )}

            <Col xs={12} className='text-center mt-2 pt-50'>
              <Button type='submit' className='me-1' color='primary' disabled={store.isCreating}>
                Створити
              </Button>
              <Button type='reset' color='secondary' outline onClick={() => {
                reset()
                props.closeCreateModal()
              }}>
                Відмінити
              </Button>
            </Col>
          </Row>
        </ModalBody>
      </Modal>
    </Fragment>
  )
}

export default AddLessonExerciseModal
