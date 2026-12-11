import { QuestionType } from "@examplary/apps";

export default new QuestionType({
  id: "examplary.default.exam-intro",
  name: {
    en: "Introduction",
    nl: "Introductie",
    de: "Einleitung",
    es: "Introducción",
  },
  description: {
    en: "Text shown to the student at the start of the test.",
    nl: "Tekst die aan de student wordt getoond aan het begin van de test.",
    de: "Text, der den Schülerinnen und Schülern zu Beginn des Tests angezeigt wird.",
    es: "Texto que se muestra a los estudiantes al comienzo del examen.",
  },
  icon: "./exam-intro/icon.svg",
  settings: [],
  backgroundColor: "#f9dafc",
  generation: {
    enabled: true,
  },
  hideSettings: true,
  index: -3000,
  defaultPinned: true,
  enforcePosition: "start",
  enforceTitle: {
    en: "Introduction",
    nl: "Introductie",
    de: "Einleitung",
    es: "Introducción",
  },
  // Example question and answer per language, the Dutch merged over the English
  metadata: {
    preview: {
      en: {
        question: {
          title: "Introduction",
          description:
            "Welcome to this exam! You have 90 minutes to complete all questions. Read each question carefully before answering, and keep an eye on the timer in the corner. Good luck!",
          settings: {},
        },
        answer: {},
      },
      nl: {
        question: {
          title: "Introductie",
          description:
            "Welkom bij deze toets! Je hebt 90 minuten om alle vragen te maken. Lees elke vraag goed voordat je antwoordt, en houd de timer in de hoek in de gaten. Succes!",
        },
      },
      de: {
        question: {
          title: "Einleitung",
          description:
            "Willkommen zu diesem Test! Du hast 90 Minuten Zeit, alle Fragen zu bearbeiten. Lies jede Frage sorgfältig, bevor du antwortest, und behalte den Timer in der Ecke im Blick. Viel Erfolg!",
        },
      },
      es: {
        question: {
          title: "Introducción",
          description:
            "¡Te damos la bienvenida a este examen! Tienes 90 minutos para responder todas las preguntas. Lee cada pregunta con atención antes de responder y no pierdas de vista el temporizador de la esquina. ¡Mucho éxito!",
        },
      },
    },
  },
  readme: {
    en: "./exam-intro/README.md",
    nl: "./exam-intro/README.nl.md",
    de: "./exam-intro/README.de.md",
    es: "./exam-intro/README.es.md",
  },
  previewImage: {
    en: "./exam-intro/preview.png",
    nl: "./exam-intro/preview.nl.png",
  },
});
