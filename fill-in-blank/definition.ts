import { QuestionType } from "@examplary/apps";

import validateQuestion from "./functions/validate-question";
import responseProcessing from "./response-processing";

const fillInBlank = new QuestionType({
  id: "examplary.expansion.fill-in-blank",
  name: {
    en: "Fill in the blanks",
    nl: "Aanvullen",
    de: "Lückentext",
    es: "Completar espacios",
  },
  description: {
    en: "Requires student to fill in one or more blanks with a short text answer. Also known as 'cloze' questions.",
    nl: "Vraagt de student om een of meer lege plekken in te vullen met een kort tekstantwoord. Ook wel 'cloze' vragen genoemd.",
    de: "Lernende füllen eine oder mehrere Lücken mit einer kurzen Textantwort. Auch als „Cloze“-Fragen bekannt.",
    es: "Los estudiantes completan uno o más espacios con una respuesta de texto corta. También se conocen como preguntas cloze.",
  },
  icon: "./fill-in-blank/icon.svg",
  components: {
    assessment: "./fill-in-blank/component-assessment.tsx",
    print: "./fill-in-blank/component-print.tsx",
    results: "./fill-in-blank/component-results.tsx",
    "settings-area": "./fill-in-blank/component-settings-area.tsx",
  },
  generation: {
    enabled: true,
    instructions: `Generate settings that look like this: {"text": "The capital of France is ___ and the capital of Spain is ___", "correctAnswer": ["Paris", "Madrid"]}
There needs to be at least one blank (___) in the text, and the correctAnswer array needs to have the same number of entries as there are blanks in the text. 
Only include the text with blanks in the \`text\` field in the settings. Do not add it to the description, and do not give away the correct answers other than 
in the \`correctAnswer\` field in the settings. Do not include underscores within <inline-math> expressions.
If other answers are also correct for a blank, list them all in \`alternativeAnswers\`, with one list per blank: {"text": "___ fliegst du?", "correctAnswer": ["Wann"], "alternativeAnswers": [["Wohin"]]}
Since this question type is either always good or wrong, by default make sure this question has a 1 point value, unless otherwise specified.
Make sure the words to fill in are not used in the title or description of the question.
`,
  },
  scanning: {
    instructions: `The answer should be an array of strings, with one entry for each blank in the text. 
For example, if the text has two blanks, the answer should look like ["Paris", "Madrid"]. 
Make sure to return only the array of strings as the answer, without any additional text or formatting.
Each entry is compared to the correct answer for its blank, so it should contain only what the student wrote in that blank, in the order of the blanks.

Example: If the \`text\` setting is "The capital of France is ___ and the capital of Spain is ___", and the student has 
written "The capital of France is Paris and the capital of Spain is Madrid", then the answer value should be ["Paris", "Madrid"].
`,
  },
  timeEstimateMinutes: 2,
  hasSimpleScoring: true,
  defaultPinned: true,
  settings: [
    {
      id: "text",
      type: "string",
      name: "The question text with blanks",
      description:
        "The text of the question (string), with blanks represented by ___",
      hidden: true,
      required: true,
    },
    {
      id: "correctAnswer",
      type: "string-array",
      name: "Correct answer",
      description:
        "The correct answer(s) to the question, that represent the blanks. There needs to be the same number of entries as there are blanks in the text.",
      hidden: true,
      required: true,
    },
    {
      id: "alternativeAnswers",
      type: "custom",
      name: "Alternative answers per blank",
      description:
        'Optional. For each blank, other answers that are accepted besides its entry in `correctAnswer`, e.g. `[["Parijs"], []]`. An empty list (or no entry) accepts only the correct answer.',
      hidden: true,
      schema: {
        type: "array",
        items: {
          type: "array",
          items: {
            type: "string",
          },
        },
      },
    },
    {
      id: "choices",
      type: "custom",
      name: "Choices per blank",
      description:
        'Optional. For each blank, the options the student picks from in a dropdown, e.g. `[["is", "are"], []]`. An empty list (or no entry) makes the blank a free text input. The correct answer for a dropdown blank must be one of its options.',
      hidden: true,
      schema: {
        type: "array",
        items: {
          type: "array",
          items: {
            type: "string",
          },
        },
      },
    },
    {
      id: "exactValuesCaseInsensitive",
      type: "boolean",
      name: {
        en: "Ignore spaces/capitals",
        nl: "Negeer spaties/hoofdletters",
        de: "Leerzeichen/Großschreibung ignorieren",
        es: "Ignorar espacios/mayúsculas",
      },
      description:
        "Leading/trailing whitespace is always ignored when comparing the student's answer to the correct answer. When this is enabled, letter casing is ignored too.",
      default: true,
    },
    {
      id: "exactOrder",
      type: "boolean",
      name: {
        en: "Exact order",
        nl: "Exacte volgorde",
        de: "Genaue Reihenfolge",
        es: "Orden exacto",
      },
      description:
        "When enabled, every blank has to be filled in with the correct answer configured for that blank. When disabled, any of the correct answers is accepted in any blank, as long as each correct answer is used exactly once.",
      default: true,
    },
  ],
  responseProcessing,
  export: {
    qti3: {
      gaps: {
        text: "=$.question.settings.text",
        answers: "=$.question.settings.correctAnswer",
        caseInsensitive: "=$.question.settings.exactValuesCaseInsensitive",
        anyOrder: "=$.question.settings.exactOrder = false",
      },
    },
  },
  import: {
    qti3: {
      gaps: true,
      settings: {
        text: "=$.text",
        correctAnswer: "=$.answers",
        choices: "=$.choices",
        exactValuesCaseInsensitive: "=$.caseInsensitive",
        exactOrder: "=$not($.anyOrder)",
      },
    },
  },
  translations: {
    text: {
      en: "Text to complete",
      nl: "Tekst om in te vullen",
      de: "Zu ergänzender Text",
      es: "Texto para completar",
    },
    placeholder: {
      en: "The capital of France is ___",
      nl: "De hoofdstad van Frankrijk is ___",
      de: "Die Hauptstadt von Frankreich ist ___",
      es: "La capital de Francia es ___",
    },
    help: {
      en: "Use three underscores (___) to indicate a blank.",
      nl: "Gebruik drie onderstrepingstekens (___) om een lege plek aan te geven.",
      de: "Verwenden Sie drei Unterstriche (___), um eine Lücke zu kennzeichnen.",
      es: "Usa tres guiones bajos (___) para indicar un espacio en blanco.",
    },
    "help-chips": {
      en: "Type three underscores (___) to add a blank, then click it to set the answer.",
      nl: "Typ drie onderstrepingstekens (___) om een lege plek toe te voegen en klik erop om het antwoord in te stellen.",
      de: "Geben Sie drei Unterstriche (___) ein, um eine Lücke hinzuzufügen, und klicken Sie darauf, um die Antwort festzulegen.",
      es: "Escribe tres guiones bajos (___) para añadir un espacio en blanco y haz clic en él para establecer la respuesta.",
    },
    "insert-blank": {
      en: "Insert blank",
      nl: "Lege plek invoegen",
      de: "Lücke einfügen",
      es: "Insertar espacio en blanco",
    },
    "correct-answer": {
      en: "Correct answer",
      nl: "Correct antwoord",
      de: "Richtige Antwort",
      es: "Respuesta correcta",
    },
    "correct-answers": {
      en: "Correct answers",
      nl: "Correct antwoorden",
      de: "Richtige Antworten",
      es: "Respuestas correctas",
    },
    "add-answer": {
      en: "Add answer",
      nl: "Antwoord toevoegen",
      de: "Antwort hinzufügen",
      es: "Añadir respuesta",
    },
    "add-option": {
      en: "Add option",
      nl: "Optie toevoegen",
      de: "Option hinzufügen",
      es: "Añadir opción",
    },
    remove: {
      en: "Remove",
      nl: "Verwijderen",
      de: "Entfernen",
      es: "Quitar",
    },
    "show-as-dropdown": {
      en: "Show as dropdown",
      nl: "Toon als keuzemenu",
      de: "Als Dropdown anzeigen",
      es: "Mostrar como menú desplegable",
    },
    choices: {
      en: "Dropdown options (optional)",
      nl: "Keuzemenu-opties (optioneel)",
      de: "Dropdown-Optionen (optional)",
      es: "Opciones del menú desplegable (opcional)",
    },
    "choices-placeholder": {
      en: "is; are",
      nl: "is; zijn",
      de: "ist; sind",
      es: "es; son",
    },
    "answer-not-in-choices": {
      en: "The correct answer must be one of the dropdown options.",
      nl: "Het correcte antwoord moet een van de keuzemenu-opties zijn.",
      de: "Die richtige Antwort muss eine der Dropdown-Optionen sein.",
      es: "La respuesta correcta debe ser una de las opciones del menú desplegable.",
    },
    choose: {
      en: "Choose...",
      nl: "Kies...",
      de: "Auswählen...",
      es: "Elige...",
    },
  },
  // Example question and answer per language, the Dutch merged over the English
  metadata: {
    preview: {
      en: {
        question: {
          title: "European capitals",
          description: "Fill in the missing capitals.",
          settings: {
            text: "The capital of France is ___ and the capital of Spain is ___.",
            correctAnswer: ["Paris", "Madrid"],
          },
        },
        answer: { value: ["Paris"] },
      },
      nl: {
        question: {
          title: "Europese hoofdsteden",
          description: "Vul de ontbrekende hoofdsteden in.",
          settings: {
            text: "De hoofdstad van Frankrijk is ___ en de hoofdstad van Spanje is ___.",
            correctAnswer: ["Parijs", "Madrid"],
          },
        },
        answer: { value: ["Parijs"] },
      },
      de: {
        question: {
          title: "Hauptstädte in Europa",
          description: "Fülle die fehlenden Hauptstädte aus.",
          settings: {
            text: "Die Hauptstadt von Frankreich ist ___ und die Hauptstadt von Spanien ist ___.",
            correctAnswer: ["Paris", "Madrid"],
          },
        },
        answer: { value: ["Paris"] },
      },
      es: {
        question: {
          title: "Capitales de Europa",
          description: "Completa las capitales que faltan.",
          settings: {
            text: "La capital de Francia es ___ y la capital de España es ___.",
            correctAnswer: ["París", "Madrid"],
          },
        },
        answer: { value: ["París"] },
      },
    },
  },
  readme: {
    en: "./fill-in-blank/README.md",
    nl: "./fill-in-blank/README.nl.md",
    de: "./fill-in-blank/README.de.md",
    es: "./fill-in-blank/README.es.md",
  },
  previewImage: {
    en: "./fill-in-blank/preview.png",
    nl: "./fill-in-blank/preview.nl.png",
  },
});

fillInBlank.addValidator(validateQuestion);

export default fillInBlank;
