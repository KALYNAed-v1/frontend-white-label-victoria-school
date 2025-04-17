import { Fragment, useEffect, useState } from "react";
import { Input, ListGroup, ListGroupItem, PopoverBody, PopoverHeader, UncontrolledPopover, UncontrolledTooltip } from "reactstrap";
import parse from 'html-react-parser'
import reactStringReplace from 'react-string-replace'
import { Eye } from "react-feather"

/**
 * Normalizes different types of apostrophes to a single type
 * @param {string} str - Input string
 * @returns {string} - String with normalized apostrophes
 */
const normalizeApostrophes = (str) => {
  if (!str) return str;
  
  // Replace all types of apostrophes with a single quote
  return str
    .replace(/[\u2018\u2019\u201A\u201B\u2032\u2035]/g, "'") // Smart quotes
    .replace(/[\u0060\u00B4\u02BB\u02BC\u02BD\u02BE\u02BF]/g, "'") // Other types of apostrophes
    .replace(/`/g, "'"); // Backtick
};

// Pre-compiled regex patterns for better performance
const CONTRACTIONS = {
  // English contractions
  "aren't": "are not",
  "can't": "cannot",
  "couldn't": "could not",
  "didn't": "did not",
  "doesn't": "does not",
  "don't": "do not",
  "hadn't": "had not",
  "hasn't": "has not",
  "haven't": "have not",
  "he'd": "he would",
  "he'll": "he will",
  "he's": "he is",
  "i'd": "i would",
  "i'll": "i will",
  "i'm": "i am",
  "i've": "i have",
  "isn't": "is not",
  "it's": "it is",
  "let's": "let us",
  "mightn't": "might not",
  "mustn't": "must not",
  "shan't": "shall not",
  "she'd": "she would",
  "she'll": "she will",
  "she's": "she is",
  "shouldn't": "should not",
  "that's": "that is",
  "there's": "there is",
  "they'd": "they would",
  "they'll": "they will",
  "they're": "they are",
  "they've": "they have",
  "we'd": "we would",
  "we're": "we are",
  "we've": "we have",
  "weren't": "were not",
  "what'll": "what will",
  "what're": "what are",
  "what's": "what is",
  "what've": "what have",
  "where's": "where is",
  "who'd": "who would",
  "who'll": "who will",
  "who're": "who are",
  "who's": "who is",
  "who've": "who have",
  "won't": "will not",
  "wouldn't": "would not",
  "you'd": "you would",
  "you'll": "you will",
  "you're": "you are",
  "you've": "you have",
  // French contractions
  "au": "à le",
  "aux": "à les",
  "du": "de le",
  "des": "de les",
  // Italian contractions
  "all'": "a la",
  "dell'": "della",
  "dall'": "dalla",
  "nell'": "nella",
  "sull'": "sulla",
  // Spanish contractions
  "al": "a el",
  "del": "de el",
  // German contractions
  "am": "an dem",
  "ans": "an das",
  "aufs": "auf das",
  "beim": "bei dem",
  "durchs": "durch das",
  "fürs": "für das",
  "hinterm": "hinter dem",
  "hinters": "hinter das",
  "ins": "in das",
  "übers": "über das",
  "ums": "um das",
  "unters": "unter das",
  "vom": "von dem",
  "vors": "vor das",
  "zum": "zu dem",
  "zur": "zu der"
};

// Create reverse mapping (full form to contraction)
const REVERSE_CONTRACTIONS = {};
Object.entries(CONTRACTIONS).forEach(([contraction, full]) => {
  REVERSE_CONTRACTIONS[full] = contraction;
});

// Combine both mappings
const COMBINED_MAPPINGS = {
  ...CONTRACTIONS,
  ...REVERSE_CONTRACTIONS
};

// Create separate patterns for contractions with and without apostrophes
const APOSTROPHE_CONTRACTIONS = Object.keys(COMBINED_MAPPINGS).filter(key => key.includes("'"));
const NON_APOSTROPHE_CONTRACTIONS = Object.keys(COMBINED_MAPPINGS).filter(key => !key.includes("'"));

const APOSTROPHE_PATTERN = new RegExp(
  APOSTROPHE_CONTRACTIONS
    .map(key => `\\b${key}\\b`)
    .join('|'),
  'gi'
);

const NON_APOSTROPHE_PATTERN = new RegExp(
  NON_APOSTROPHE_CONTRACTIONS
    .map(key => `\\b${key}\\b`)
    .join('|'),
  'gi'
);

/**
 * Expands common contractions in multiple languages
 * @param {string} str - Input string
 * @returns {string} - String with expanded contractions
 */
const expandContractions = (str) => {
  if (!str) return str;
  
  // First normalize apostrophes
  const normalizedStr = normalizeApostrophes(str);
  
  // Process contractions with apostrophes first
  let result = normalizedStr.replace(APOSTROPHE_PATTERN, match => {
    const normalized = COMBINED_MAPPINGS[match.toLowerCase()];
    return normalized || match;
  });
  
  // Then process contractions without apostrophes
  result = result.replace(NON_APOSTROPHE_PATTERN, match => {
    const normalized = COMBINED_MAPPINGS[match.toLowerCase()];
    return normalized || match;
  });
  
  return result;
};

/**
 * Normalizes string for comparison by:
 * 1. Converting to lowercase
 * 2. Normalizing apostrophes
 * 3. Expanding contractions
 * 4. Trimming whitespace
 * 5. Normalizing multiple spaces to single space
 * @param {string} str - Input string
 * @returns {string} - Normalized string
 */
const normalizeStringForComparison = (str) => {
  if (!str) return str;
  
  return expandContractions(normalizeApostrophes(str))
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ');
};

const parseInputs = (exercise, exerciseUserAnswers) => {
  return exercise.data.fill_in_gaps.sentences.map((sentence, sentenceIndex) => {
    let sentenceInput = []

    for (let i = 0; i < sentence.text.split('$input').length; i++) {
      sentenceInput[i] = {
        value: '',
        lastAnswerValue: null,
        isDisabled: false,
        valid: undefined,
        invalid: undefined,
        correctAnswer: null,
        answers: exerciseUserAnswers ?
          exerciseUserAnswers.filter(
            answer => answer.position === i && answer.sentenceIndex === sentenceIndex
          ) : []
      }

      if (sentenceInput[i].answers) {
        if (sentenceInput[i].answers.length > 0) {
          sentenceInput[i].lastAnswerValue = sentenceInput[i].answers[sentenceInput[i].answers.length-1]
          sentenceInput[i].value = sentenceInput[i].answers[sentenceInput[i].answers.length-1].answer
        }

        if (sentenceInput[i].answers.length > 2) {
          sentenceInput[i].isDisabled = true
        }
      }

      sentenceInput[i].correctAnswer = sentence.words.find(sw => sw.position === i)

      if (sentenceInput[i].lastAnswerValue) {

        if (sentenceInput[i].correctAnswer && (sentenceInput[i].correctAnswer.words[0].toLowerCase().trim() === '' || sentenceInput[i].correctAnswer.words[0].toLowerCase().trim() === ' ')) {
          sentenceInput[i].valid = undefined
          sentenceInput[i].invalid = undefined
        } else {
          let cleanCorrectAnswer = sentenceInput[i].correctAnswer ? normalizeStringForComparison(sentenceInput[i].correctAnswer.words[0]) : ''
          let cleanLastAnswer = normalizeStringForComparison(sentenceInput[i].lastAnswerValue.answer)

          if (cleanCorrectAnswer[cleanCorrectAnswer.length - 1] === ".") {
            cleanCorrectAnswer = cleanCorrectAnswer.slice(0, -1).trim();
          }

          if (cleanLastAnswer[cleanLastAnswer.length - 1] === ".") {
            cleanLastAnswer = cleanLastAnswer.slice(0, -1).trim();
          }

          if (cleanCorrectAnswer[cleanCorrectAnswer.length - 1] === "?") {
            cleanCorrectAnswer = cleanCorrectAnswer.slice(0, -1).trim();
          }

          if (cleanLastAnswer[cleanLastAnswer.length - 1] === "?") {
            cleanLastAnswer = cleanLastAnswer.slice(0, -1).trim();
          }

          if (cleanCorrectAnswer[cleanCorrectAnswer.length - 1] === "!") {
            cleanCorrectAnswer = cleanCorrectAnswer.slice(0, -1).trim();
          }

          if (cleanLastAnswer[cleanLastAnswer.length - 1] === "!") {
            cleanLastAnswer = cleanLastAnswer.slice(0, -1).trim();
          }

          if (cleanLastAnswer === cleanCorrectAnswer) {
            sentenceInput[i].valid = true
            sentenceInput[i].isDisabled = true
          } else {
            sentenceInput[i].invalid = true
          }
        }

        if (sentenceInput[i].isDisabled) {
          if (sentenceInput[i].correctAnswer) {
            if (sentenceInput[i].correctAnswer.words[0].length > 15) {
              sentenceInput[i].width = sentenceInput[i].correctAnswer.words[0].length + 4
            } else {
              sentenceInput[i].width = 17
            }
          } else {
            sentenceInput[i].width = 17
          }
        } else {
          if (sentenceInput[i].lastAnswerValue.answer.length > 15) {
            sentenceInput[i].width = sentenceInput[i].lastAnswerValue.answer.length + 4
          } else {
            sentenceInput[i].width = 17
          }
        }
      } else {
        sentenceInput[i].width = 17
      }
    }

    return sentenceInput
  })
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
  selectedSection
*/
const FillInTheGaps = ({
   exercise,
   exerciseUserAnswers,
   userRole,
   readOnly,
   selectedSection,
   setAnswer
}) => {
  const [inputs, setInputs] = useState(parseInputs(exercise, exerciseUserAnswers))

  useEffect(() => {
    setInputs(parseInputs(exercise, exerciseUserAnswers))
  }, [exerciseUserAnswers, selectedSection])

  const answerFillInGaps = (exercise, sentenceIndex, position) => {
    return (e) => {
      if (e.target.value !== '' && !readOnly) {
        setAnswer(exercise, {
          answer: {
            position,
            sentenceIndex,
            answer: e.target.value
          }
        })
      }
    }
  }

  const onInputChange = (sentenceIndex, position) => {
    return (e) => {
      if (!readOnly) {
        setInputs(JSON.parse(JSON.stringify(inputs)).map((input, si) => {
          if (si === sentenceIndex) {
            input[position].width = e.target.value.length > 15 ? e.target.value.length + 2 : 17
            input[position].value = e.target.value
          }

          return input;
        }))
      }
    }
  }

  return (
    <Fragment>
      {
        exercise.data.fill_in_gaps.sentences.map((sentence, sentenceIndex) => {
          let currentPosition = -1;

          return (
            <p style={{ lineHeight: '40px' }}>
              { parse(
                sentence.text,
                {
                  replace: (node) => {
                    if (node.type === 'text' && node.data.includes('$input')) {
                      const elem = reactStringReplace(node.data, "$input", (match, i) => {
                        currentPosition ++

                        const randKey = `teacher-fill-in-gaps-${exercise.id}-${sentenceIndex}-${currentPosition}`
                        const input = inputs[sentenceIndex][currentPosition]

                        return (
                          <>
                            {
                              input.isDisabled ? (
                                <Input
                                  type='text'
                                  //size={'lg'}
                                  className="disable-translate"
                                  valid={true}
                                  invalid={false}
                                  disabled={input.isDisabled || readOnly}
                                  value={input.correctAnswer ? input.correctAnswer.words[0] : ''}
                                  style={{
                                    width: input.width + 'ch',
                                    display: 'inline-block',
                                    marginLeft: 8,
                                    marginRight: 8,
                                    textAlign: 'center',
                                  }}
                                  id={randKey}
                                  onBlur={answerFillInGaps(exercise, sentenceIndex, currentPosition)}
                                />
                              ) : (
                                <Input
                                  type='text'
                                  //size={'sm'}
                                  valid={input.valid}
                                  invalid={input.invalid}
                                  isDisabled={input.isDisabled || readOnly}
                                  className="disable-translate"
                                  value={input.value}
                                  style={{
                                    width: input.width + 'ch',
                                    display: 'inline-block',
                                    textAlign: 'center',
                                    marginLeft: 8,
                                    marginRight: 8
                                  }}
                                  id={randKey}
                                  onChange={onInputChange(sentenceIndex, currentPosition)}
                                  onBlur={answerFillInGaps(exercise, sentenceIndex, currentPosition)}
                                />
                              )
                            }

                            {
                              ['schoolAdmin', 'teacher'].includes(userRole) && (
                                <UncontrolledTooltip placement='top' target={randKey}>
                                  { input?.correctAnswer?.words[0] || '' }
                                </UncontrolledTooltip>
                              )
                            }

                            <span id={`${randKey}-answers`}>
                              <Eye size={14} />
                            </span>{' '}
                            <UncontrolledPopover trigger={"hover"} placement='top' target={`${randKey}-answers`}>
                              <PopoverHeader>Історія відповідей</PopoverHeader>
                              <PopoverBody>
                                <ListGroup>
                                {input.answers && input.answers.length > 0 && input.answers.map((answer) => {
                                  let cleanCorrectAnswer = normalizeStringForComparison(input.correctAnswer.words[0])
                                  let cleanLastAnswer = normalizeStringForComparison(answer.answer)

                                  if (cleanCorrectAnswer[cleanCorrectAnswer.length-1] === ".") {
                                    cleanCorrectAnswer = cleanCorrectAnswer.slice(0,-1).trim();
                                  }

                                  if (cleanLastAnswer[cleanLastAnswer.length-1] === ".") {
                                    cleanLastAnswer = cleanLastAnswer.slice(0,-1).trim();
                                  }

                                  if (cleanCorrectAnswer[cleanCorrectAnswer.length-1] === "?") {
                                    cleanCorrectAnswer = cleanCorrectAnswer.slice(0,-1).trim();
                                  }

                                  if (cleanLastAnswer[cleanLastAnswer.length-1] === "?") {
                                    cleanLastAnswer = cleanLastAnswer.slice(0,-1).trim();
                                  }

                                  if (cleanCorrectAnswer[cleanCorrectAnswer.length-1] === "!") {
                                    cleanCorrectAnswer = cleanCorrectAnswer.slice(0,-1).trim();
                                  }

                                  if (cleanLastAnswer[cleanLastAnswer.length-1] === "!") {
                                    cleanLastAnswer = cleanLastAnswer.slice(0,-1).trim();
                                  }

                                  const isCorrect = cleanLastAnswer === cleanCorrectAnswer


                                  if (isCorrect) {
                                    return (
                                      <ListGroupItem color='success'>
                                        {answer.answer}
                                      </ListGroupItem>
                                    )
                                  } else {
                                    return (
                                      <ListGroupItem color='danger'>
                                        {answer.answer}
                                      </ListGroupItem>
                                    )
                                  }
                                })}
                                {!input.answers || input.answers.length < 1 && (<p>Відповідей не додано</p>)}
                                </ListGroup>

                              </PopoverBody>
                            </UncontrolledPopover>
                          </>
                        );
                      })

                      return <span style={{lineHeight: '60px'}}>{elem.map(el => (<span>{el}</span>))}</span>
                    }

                    return node
                  }
                }
                )
              }
            </p>
          )
        })
      }
    </Fragment>
  )
}

export { FillInTheGaps }
