import { QuestionType } from "@examplary/apps";

export default new QuestionType({
  id: "examplary.default.single-line-text",
  name: {
    en: "Short answer",
    nl: "Kort antwoord",
    de: "Kurze Antwort",
    es: "Respuesta corta",
  },
  description: {
    en: "A question that requires a short text response.",
    nl: "Een vraag die een kort tekstantwoord vereist.",
    de: "Eine Frage, die eine kurze Textantwort erfordert.",
    es: "Una pregunta que requiere una respuesta de texto corta.",
  },
  icon: "./single-line-text/icon.svg",
  components: {
    assessment: "./single-line-text/component-assessment.tsx",
    print: "./single-line-text/component-print.tsx",
  },
  generation: {
    enabled: true,
  },
  grading: {
    enabled: true,
  },
  timeEstimateMinutes: 2,
  settings: [
    {
      id: "maxLength",
      type: "number",
      name: {
        en: "Maximum length",
        nl: "Maximale lengte",
        de: "Maximale Länge",
        es: "Longitud máxima",
      },
      min: 1,
      max: 1000,
      step: 1,
      required: false,
      description:
        "The maximum number of characters allowed in the answer - optional. Don't include unless relevant.",
    },
  ],
  shortcut: "1",
  index: 100,
  defaultPinned: true,
  export: {
    qti3: {
      interaction: {
        type: "TextEntryInteraction",
        options: {
          expectedLength: "=$.question.settings.maxLength",
        },
      },
    },
  },
  import: {
    qti3: {
      interaction: {
        type: "TextEntryInteraction",
      },
      settings: {
        expectedLength: "=$.interaction.expectedLength ?? 50",
        placeholder:
          "=$.interaction.placeholderText ? $.interaction.placeholderText",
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
  // Example question and answer per language, the Dutch merged over the English
  metadata: {
    preview: {
      en: {
        question: {
          title: "Chemical symbols",
          description: "What is the chemical symbol for gold?",
          settings: { maxLength: 10 },
        },
        answer: { value: "Au" },
      },
      nl: {
        question: {
          title: "Scheikundige symbolen",
          description: "Wat is het scheikundige symbool voor goud?",
        },
      },
      de: {
        question: {
          title: "Chemische Symbole",
          description: "Wie lautet das chemische Symbol für Gold?",
        },
      },
      es: {
        question: {
          title: "Símbolos químicos",
          description: "¿Cuál es el símbolo químico del oro?",
        },
      },
    },
  },
  readme: {
    en: "./single-line-text/README.md",
    nl: "./single-line-text/README.nl.md",
    de: "./single-line-text/README.de.md",
    es: "./single-line-text/README.es.md",
  },
  previewImage: {
    en: "./single-line-text/preview.png",
    nl: "./single-line-text/preview.nl.png",
  },
});
