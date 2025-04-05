import { Image } from './Image'
import { Gif } from './Gif'
import { Video } from './Video'
import { Pdf } from './Pdf'
import { Audio } from './Audio'
import { ExternalLink } from './ExternalLink'
import { Notify } from './Notify'
import { Streamable } from './Streamable'
import { Figma } from './Figma'
import { Miro } from './Miro'
import { LearningApps } from './LearningApps'
import { Quizlet } from './Quizlet'
import { Wordwall } from './Wordwall'
import { Article } from './Article'
import { ImageSet } from './ImageSet'
import { SortSentences } from './SortSentences'
import { VoiceRecording } from './VoiceRecording'
import { Wordlist } from './Wordlist'
import { SortIntoColumns } from './SortIntoColumns'
import { LabelThePictures } from './LabelThePictures'
import { WordOrder } from './WordOrder'
import { MatchTheWords } from './MatchTheWords'
import { FillInTheGaps } from './FillInTheGaps'
import { FillInTheGapsFromTheBox } from './FillInTheGapsFromTheBox'
import { TrueFalse } from './TrueFalse'
import { ChooseCorrectOption } from './ChooseCorrectOption'
import { Test } from './Test'

const exercises = {
  'image': Image,
  'gif': Gif,
  'video': Video,
  'pdf': Pdf,
  'audio': Audio,
  'external_link': ExternalLink,
  'notify': Notify,
  'streamable': Streamable,
  'figma': Figma,
  'miro_integration': Miro,
  'learningapps_integration': LearningApps,
  'quizlet_integration': Quizlet,
  'wordwall_integration': Wordwall,
  'article': Article,
  'image_set': ImageSet,
  'sort_sentences': SortSentences,
  'voice_recording': VoiceRecording,
  'wordlist': Wordlist,
  'sort_into_columns': SortIntoColumns,
  'label_the_pictures': LabelThePictures,
  'word_order': WordOrder,
  'test': Test,
  'true_false': TrueFalse,
  'match_the_words': MatchTheWords,
  'choose_correct_option': ChooseCorrectOption,
  'fill_in_gaps': FillInTheGaps,
  'fill_in_gaps_from_box': FillInTheGapsFromTheBox
}

export const getExercise = (type) => exercises[type]
