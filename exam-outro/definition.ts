import { QuestionType } from "@examplary/apps";

export default new QuestionType({
  id: "examplary.default.exam-outro",
  name: {
    en: "Outro",
    nl: "Afronding",
    de: "Abschluss",
    es: "Cierre",
  },
  description: {
    en: "Final text shown to the student after the test.",
    nl: "Laatste tekst na afloop van de toets.",
    de: "Abschließender Text, der nach dem Test angezeigt wird.",
    es: "Texto final que se muestra al terminar el examen.",
  },
  icon: "./exam-outro/icon.svg",
  settings: [],
  backgroundColor: "#e2f3e6",
  generation: {
    enabled: true,
  },
  hideSettings: true,
  index: -1000,
  defaultPinned: true,
  enforcePosition: "end",
  enforceTitle: {
    en: "Outro",
    nl: "Afronding",
    de: "Abschluss",
    es: "Cierre",
  },
  // Example question and answer per language, the Dutch merged over the English
  metadata: {
    preview: {
      en: {
        question: {
          title: "Outro",
          description:
            "You have reached the end of the exam. Take a moment to review your answers before submitting. Once you submit, you can no longer make changes.",
          settings: {},
        },
        answer: {},
      },
      nl: {
        question: {
          title: "Afronding",
          description:
            "Je bent aan het einde van de toets. Neem even de tijd om je antwoorden na te lopen voordat je inlevert. Na het inleveren kun je niets meer wijzigen.",
        },
      },
      de: {
        question: {
          title: "Abschluss",
          description:
            "Du hast das Ende des Tests erreicht. Nimm dir einen Moment Zeit, deine Antworten noch einmal durchzusehen, bevor du abgibst. Nach der Abgabe kannst du keine Änderungen mehr vornehmen.",
        },
      },
      es: {
        question: {
          title: "Cierre",
          description:
            "Has llegado al final del examen. Tómate un momento para revisar tus respuestas antes de entregar. Una vez que entregues, ya no podrás hacer cambios.",
        },
      },
    },
  },
  readme: {
    en: "./exam-outro/README.md",
    nl: "./exam-outro/README.nl.md",
    de: "./exam-outro/README.de.md",
    es: "./exam-outro/README.es.md",
  },
  previewImage: {
    en: "./exam-outro/preview.png",
    nl: "./exam-outro/preview.nl.png",
  },
});
