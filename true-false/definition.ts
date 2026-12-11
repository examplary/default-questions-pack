import { QuestionType } from "@examplary/apps";

import validateQuestion from "./functions/validate-question";

const trueFalse = new QuestionType({
  id: "examplary.default.true-false",
  name: {
    en: "True/false",
    nl: "Waar/onwaar",
    de: "Richtig/Falsch",
    es: "Verdadero/falso",
  },
  description: {
    en: "A question that requires students to choose between true or false.",
    nl: "Een ja/nee-vraag met twee mogelijke antwoorden.",
    de: "Eine Frage, bei der Lernende zwischen richtig und falsch wählen müssen.",
    es: "Una pregunta en la que el estudiante debe elegir entre verdadero y falso.",
  },
  icon: "./true-false/icon.svg",
  components: {
    assessment: "./true-false/component-assessment.tsx",
    print: "./true-false/component-print.tsx",
    results: "./true-false/component-results.tsx",
  },
  hasSimpleScoring: true,
  generation: {
    enabled: true,
  },
  scanning: {
    instructions: `The answer should be a single string, either exactly 'true' or exactly 'false' (case sensitive).
If the answer is close to 'true' or 'false', change it to match exactly. Only do this if the answer is very close to 'true' or 'false', otherwise leave it as is.
If the student specifies just the letter 'A', that means true, or 'B' for false.
`,
  },
  timeEstimateMinutes: 1,
  index: 400,
  defaultPinned: true,
  settings: [
    {
      id: "correctAnswer",
      name: {
        en: "Correct answer",
        nl: "Juiste antwoord",
        de: "Richtige Antwort",
        es: "Respuesta correcta",
      },
      type: "enum",
      required: true,
      description:
        "The correct answer to the question, either 'true' or 'false' (as a JSON string!).",
      options: [
        {
          value: "true",
          label: {
            en: "True",
            nl: "Waar",
            de: "Richtig",
            es: "Verdadero",
          },
        },
        {
          value: "false",
          label: {
            en: "False",
            nl: "Onwaar",
            de: "Falsch",
            es: "Falso",
          },
        },
      ],
    },
  ],
  responseProcessing: {
    condition: `=$.answer.value = $.question.settings.correctAnswer
`,
    testCases: [
      {
        question: {
          settings: {
            correctAnswer: "true",
          },
        },
        answer: {
          value: "true",
        },
        expectedOutcome: true,
      },
      {
        question: {
          settings: {
            correctAnswer: "true",
          },
        },
        answer: {
          value: "false",
        },
        expectedOutcome: false,
      },
      {
        question: {
          settings: {
            correctAnswer: "false",
          },
        },
        answer: {
          value: "false",
        },
        expectedOutcome: true,
      },
      {
        question: {
          settings: {
            correctAnswer: "false",
          },
        },
        answer: {
          value: "true",
        },
        expectedOutcome: false,
      },
    ],
  },
  export: {
    qti3: {
      interaction: {
        type: "ChoiceInteraction",
        options: {
          choices: [
            {
              identifier: "true",
              content: "True",
            },
            {
              identifier: "false",
              content: "False",
            },
          ],
          minChoices: 1,
          maxChoices: 1,
        },
      },
    },
  },
  translations: {
    true: {
      en: "True",
      nl: "Waar",
      de: "Richtig",
      es: "Verdadero",
    },
    false: {
      en: "False",
      nl: "Onwaar",
      de: "Falsch",
      es: "Falso",
    },
  },
  // Example question and answer per language, the Dutch merged over the English
  metadata: {
    preview: {
      en: {
        question: {
          title: "The Great Wall of China",
          description:
            "The Great Wall of China is visible from space with the naked eye.",
          settings: { correctAnswer: "false" },
        },
        answer: { value: "false" },
      },
      nl: {
        question: {
          title: "De Chinese Muur",
          description:
            "De Chinese Muur is met het blote oog vanuit de ruimte te zien.",
        },
      },
      de: {
        question: {
          title: "Die Chinesische Mauer",
          description:
            "Die Chinesische Mauer ist mit bloßem Auge aus dem All zu sehen.",
        },
      },
      es: {
        question: {
          title: "La Gran Muralla china",
          description:
            "La Gran Muralla china se puede ver a simple vista desde el espacio.",
        },
      },
    },
  },
  readme: {
    en: "./true-false/README.md",
    nl: "./true-false/README.nl.md",
    de: "./true-false/README.de.md",
    es: "./true-false/README.es.md",
  },
  previewImage: {
    en: "./true-false/preview.png",
    nl: "./true-false/preview.nl.png",
  },
});

trueFalse.addValidator(validateQuestion);

export default trueFalse;
