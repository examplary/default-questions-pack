import { QuestionType } from "@examplary/apps";

export default new QuestionType({
  id: "examplary.default.essay",
  name: {
    en: "Essay",
    nl: "Essay",
    de: "Essay",
    es: "Ensayo",
  },
  description: {
    en: "Prompt the student to write a long answer, often using headings and text formatting.",
    nl: "Vraag de leerling om een lang antwoord te schrijven, vaak met gebruik van kopjes en tekstopmaak.",
    de: "Bitten Sie die Schülerinnen und Schüler, eine lange Antwort zu schreiben, oft mit Überschriften und Textformatierung.",
    es: "Pide a los estudiantes que escriban una respuesta larga, a menudo con títulos y formato de texto.",
  },
  icon: "./essay/icon.svg",
  components: {
    assessment: "./essay/component-assessment.tsx",
    print: "./essay/component-print.tsx",
    results: "./essay/component-results.tsx",
  },
  generation: {
    enabled: true,
    instructions: `
      The answer to this question is a long-form essay. The student may use headings and text formatting to structure their answer.
      Settings minWords and maxWords are optional. Set them to 0 if you don't want to use them; they must be finite numbers, since the settings are stored as JSON, which has no Infinity.
    `,
  },
  grading: {
    enabled: true,
    instructions: `
      Make sure to keep in mind the word count settings when grading the essay, and
      look at the \`wordCount\` context key when evaluating the essay's length.
    `,
  },
  timeEstimateMinutes: 15,
  index: 500,
  defaultPinned: true,
  settings: [
    {
      id: "minWords",
      name: {
        en: "Minimum word count",
        nl: "Minimaal aantal woorden",
        de: "Mindestanzahl an Wörtern",
        es: "Número mínimo de palabras",
      },
      type: "number",
      placeholder: "0",
      step: 50,
    },
    {
      id: "maxWords",
      name: {
        en: "Maximum word count",
        nl: "Maximaal aantal woorden",
        de: "Höchstanzahl an Wörtern",
        es: "Número máximo de palabras",
      },
      type: "number",
      placeholder: "0",
      step: 50,
    },
  ],
  export: {
    qti3: {
      interaction: {
        type: "ExtendedTextInteraction",
        options: {},
      },
    },
  },
  import: {
    qti3: {
      interaction: {
        type: "ExtendedTextInteraction",
      },
      settings: {
        expectedLines: "=$.interaction.expectedLines ?? 5",
        expectedLength: "=$.interaction.expectedLength ?? 500",
      },
    },
  },
  translations: {
    "empty-answer": {
      en: "Empty answer",
      nl: "Leeg antwoord",
      de: "Leere Antwort",
      es: "Respuesta vacía",
    },
    "word-count_one": {
      en: "{{count}} word",
      nl: "{{count}} woord",
      de: "{{count}} Wort",
      es: "{{count}} palabra",
    },
    "word-count_other": {
      en: "{{count}} words",
      nl: "{{count}} woorden",
      de: "{{count}} Wörter",
      es: "{{count}} palabras",
    },
    "word-count-min": {
      en: "of {{min}} required",
      nl: "van {{min}} vereist",
      de: "von mindestens {{min}} erforderlich",
      es: "de {{min}} requeridas",
    },
    "word-count-max": {
      en: "({{max}} maximum)",
      nl: "({{max}} maximum)",
      de: "(höchstens {{max}})",
      es: "(máximo {{max}})",
    },
  },
  // Example question and answer per language, the Dutch merged over the English
  metadata: {
    preview: {
      en: {
        question: {
          title: "The Industrial Revolution",
          description:
            "Write an essay about the social impact of the Industrial Revolution on working-class families in Europe. Use headings to structure your answer.",
          settings: { minWords: 150, maxWords: 600 },
        },
        answer: {
          value:
            "<h2>A changing society</h2><p>The Industrial Revolution transformed European society in profound ways. Families that had worked the land for generations moved into rapidly growing cities, where factory work replaced agricultural labour.</p><p>Working conditions were often harsh, and child labour was common until reforms in the late nineteenth century began to improve daily life.</p>",
        },
      },
      nl: {
        question: {
          title: "De Industriële Revolutie",
          description:
            "Schrijf een essay over de sociale gevolgen van de Industriële Revolutie voor arbeidersgezinnen in Europa. Gebruik kopjes om je antwoord te structureren.",
        },
        answer: {
          value:
            "<h2>Een veranderende samenleving</h2><p>De Industriële Revolutie veranderde de Europese samenleving ingrijpend. Gezinnen die al generaties lang het land bewerkten, trokken naar snelgroeiende steden, waar fabriekswerk de plaats innam van werk op het land.</p><p>De arbeidsomstandigheden waren vaak zwaar, en kinderarbeid was gebruikelijk tot hervormingen aan het einde van de negentiende eeuw het dagelijks leven begonnen te verbeteren.</p>",
        },
      },
      de: {
        question: {
          title: "Die Industrielle Revolution",
          description:
            "Schreibe einen Essay über die sozialen Folgen der Industriellen Revolution für Arbeiterfamilien in Europa. Gliedere deine Antwort mit Überschriften.",
        },
        answer: {
          value:
            "<h2>Eine sich wandelnde Gesellschaft</h2><p>Die Industrielle Revolution veränderte die europäische Gesellschaft tiefgreifend. Familien, die seit Generationen das Land bestellt hatten, zogen in schnell wachsende Städte, wo die Fabrikarbeit an die Stelle der Landarbeit trat.</p><p>Die Arbeitsbedingungen waren oft hart, und Kinderarbeit war weit verbreitet, bis Reformen am Ende des neunzehnten Jahrhunderts begannen, den Alltag zu verbessern.</p>",
        },
      },
      es: {
        question: {
          title: "La Revolución Industrial",
          description:
            "Escribe un ensayo sobre el impacto social de la Revolución Industrial en las familias obreras de Europa. Usa títulos para estructurar tu respuesta.",
        },
        answer: {
          value:
            "<h2>Una sociedad en transformación</h2><p>La Revolución Industrial transformó profundamente la sociedad europea. Las familias que durante generaciones habían trabajado la tierra se trasladaron a ciudades en rápido crecimiento, donde el trabajo en las fábricas sustituyó al trabajo agrícola.</p><p>Las condiciones laborales eran a menudo duras y el trabajo infantil era habitual, hasta que las reformas de finales del siglo XIX empezaron a mejorar la vida cotidiana.</p>",
        },
      },
    },
  },
  readme: {
    en: "./essay/README.md",
    nl: "./essay/README.nl.md",
    de: "./essay/README.de.md",
    es: "./essay/README.es.md",
  },
  previewImage: { en: "./essay/preview.png", nl: "./essay/preview.nl.png" },
});
