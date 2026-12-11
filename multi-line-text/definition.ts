import { QuestionType } from "@examplary/apps";

export default new QuestionType({
  id: "examplary.default.multi-line-text",
  name: {
    en: "Long answer",
    nl: "Uitgebreid antwoord",
    de: "Lange Antwort",
    es: "Respuesta larga",
  },
  description: {
    en: "A question that requires a multi-line text response.",
    nl: "Een vraag met een lang antwoord.",
    de: "Eine Frage mit einer Antwort in mehreren Zeilen.",
    es: "Una pregunta cuya respuesta es un texto de varias líneas.",
  },
  icon: "./multi-line-text/icon.svg",
  components: {
    assessment: "./multi-line-text/component-assessment.tsx",
    print: "./multi-line-text/component-print.tsx",
  },
  capabilities: {
    "answer-scanning": true,
  },
  settings: [],
  export: {
    qti3: {
      interaction: {
        type: "ExtendedTextInteraction",
        options: {},
      },
    },
  },
  translations: {
    placeholder: {
      en: "Type your answer...",
      nl: "Typ je antwoord...",
      de: "Gib deine Antwort ein...",
      es: "Escribe tu respuesta...",
    },
  },
  generation: {
    enabled: true,
  },
  grading: {
    enabled: true,
  },
  timeEstimateMinutes: 5,
  shortcut: "2",
  index: 101,
  defaultPinned: true,
  // Example question and answer per language, the Dutch merged over the English
  metadata: {
    preview: {
      en: {
        question: {
          title: "The water cycle",
          description:
            "Describe the main stages of the water cycle in a few sentences.",
          settings: {},
        },
        answer: {
          value:
            "Water evaporates from oceans and lakes, condenses into clouds, and falls back to the surface as precipitation. It then flows back to the sea through rivers and groundwater, completing the cycle.",
        },
      },
      nl: {
        question: {
          title: "De waterkringloop",
          description:
            "Beschrijf in een paar zinnen de belangrijkste fasen van de waterkringloop.",
        },
        answer: {
          value:
            "Water verdampt uit oceanen en meren, condenseert tot wolken en valt als neerslag terug naar het aardoppervlak. Via rivieren en grondwater stroomt het daarna terug naar zee, en de kringloop is rond.",
        },
      },
      de: {
        question: {
          title: "Der Wasserkreislauf",
          description:
            "Beschreibe in einigen Sätzen die wichtigsten Phasen des Wasserkreislaufs.",
        },
        answer: {
          value:
            "Wasser verdunstet aus Ozeanen und Seen, kondensiert zu Wolken und fällt als Niederschlag zurück auf die Erdoberfläche. Über Flüsse und Grundwasser fließt es dann zurück ins Meer, und der Kreislauf schließt sich.",
        },
      },
      es: {
        question: {
          title: "El ciclo del agua",
          description:
            "Describe en unas pocas frases las etapas principales del ciclo del agua.",
        },
        answer: {
          value:
            "El agua se evapora de los océanos y los lagos, se condensa en forma de nubes y vuelve a la superficie como precipitación. Después regresa al mar a través de los ríos y las aguas subterráneas, y el ciclo se completa.",
        },
      },
    },
  },
  readme: {
    en: "./multi-line-text/README.md",
    nl: "./multi-line-text/README.nl.md",
    de: "./multi-line-text/README.de.md",
    es: "./multi-line-text/README.es.md",
  },
  previewImage: {
    en: "./multi-line-text/preview.png",
    nl: "./multi-line-text/preview.nl.png",
  },
});
