import { QuestionType } from "@examplary/apps";

export default new QuestionType({
  id: "examplary.expansion.voice-recorder",
  name: {
    en: "Voice recorder",
    nl: "Spraakopname",
    de: "Sprachaufnahme",
    es: "Grabación de voz",
  },
  description: {
    en: "Ask the student to record a spoken answer.",
    nl: "Vraag de leerling om een gesproken antwoord op te nemen.",
    de: "Bitten Sie Lernende, eine gesprochene Antwort aufzunehmen.",
    es: "Pide al estudiante que grabe una respuesta hablada.",
  },
  icon: "./voice-recorder/icon.svg",
  components: {
    assessment: "./voice-recorder/component-assessment.tsx",
    results: "./voice-recorder/component-results.tsx",
  },
  generation: {
    enabled: true,
    instructions: `Use this question type when the student should answer by speaking. The question prompt should clearly tell the student what to explain, describe, pronounce, read aloud, or reflect on.

Settings may include maxDurationSeconds, the maximum recording length in seconds. Keep it reasonable for the task. Use 60-120 seconds for short spoken answers and up to 300 seconds for longer oral explanations.
`,
  },
  grading: {
    enabled: true,
    instructions: `The answer value is an array of \`[url, name, mimeType, durationSeconds]\` for the recording the student made. The audio file itself is attached to the end of this prompt, so listen to it and grade what the student actually said.
Grade on the content of the spoken answer. Only weigh delivery, pronunciation or fluency when the question asks for it. Ignore recording artefacts such as background noise or a slow start, and do not penalise the student for them.
`,
    fileInputs: "=answer.value[0]",
  },
  timeEstimateMinutes: 5,
  settings: [
    {
      id: "maxDurationSeconds",
      name: {
        en: "Maximum recording length",
        nl: "Maximale opnameduur",
        de: "Maximale Aufnahmedauer",
        es: "Duración máxima de la grabación",
      },
      description: "Maximum recording length in seconds.",
      type: "number",
      default: 300,
      min: 10,
      max: 900,
      step: 10,
    },
  ],
  translations: {
    "empty-answer": {
      en: "Empty answer",
      nl: "Leeg antwoord",
      de: "Leere Antwort",
      es: "Respuesta vacía",
    },
    "start-recording": {
      en: "Start recording",
      nl: "Start opname",
      de: "Aufnahme starten",
      es: "Iniciar grabación",
    },
    "stop-recording": {
      en: "Stop recording",
      nl: "Stop opname",
      de: "Aufnahme beenden",
      es: "Detener grabación",
    },
    recording: {
      en: "Recording",
      nl: "Neemt op",
      de: "Aufnahme läuft",
      es: "Grabando",
    },
    uploading: {
      en: "Uploading recording...",
      nl: "Opname uploaden...",
      de: "Aufnahme wird hochgeladen...",
      es: "Subiendo grabación...",
    },
    "recorded-answer": {
      en: "Recorded answer",
      nl: "Opgenomen antwoord",
      de: "Aufgenommene Antwort",
      es: "Respuesta grabada",
    },
    "replace-recording": {
      en: "Replace recording",
      nl: "Vervang opname",
      de: "Aufnahme ersetzen",
      es: "Reemplazar grabación",
    },
    "remove-recording": {
      en: "Remove recording",
      nl: "Verwijder opname",
      de: "Aufnahme entfernen",
      es: "Quitar grabación",
    },
    "microphone-unavailable": {
      en: "Microphone recording is not available in this browser.",
      nl: "Microfoonopname is niet beschikbaar in deze browser.",
      de: "Die Mikrofonaufnahme ist in diesem Browser nicht verfügbar.",
      es: "La grabación con micrófono no está disponible en este navegador.",
    },
    "microphone-denied": {
      en: "Could not access the microphone. Check browser permissions and try again.",
      nl: "Geen toegang tot de microfoon. Controleer de browserrechten en probeer opnieuw.",
      de: "Der Zugriff auf das Mikrofon war nicht möglich. Prüfe die Browserberechtigungen und versuche es erneut.",
      es: "No se pudo acceder al micrófono. Revisa los permisos del navegador e inténtalo de nuevo.",
    },
    "upload-unavailable": {
      en: "Recording upload is not available right now.",
      nl: "Uploaden van opnames is nu niet beschikbaar.",
      de: "Das Hochladen von Aufnahmen ist derzeit nicht verfügbar.",
      es: "La subida de grabaciones no está disponible en este momento.",
    },
    "upload-failed": {
      en: "Could not upload the recording. Please try again.",
      nl: "De opname kon niet worden geüpload. Probeer het opnieuw.",
      de: "Die Aufnahme konnte nicht hochgeladen werden. Bitte versuche es erneut.",
      es: "No se pudo subir la grabación. Inténtalo de nuevo.",
    },
  },
  // Example question and answer per language, the Dutch merged over the English
  metadata: {
    preview: {
      en: {
        question: {
          title: "Read aloud",
          description:
            "Read the following passage aloud, paying attention to pronunciation: “The quick brown fox jumps over the lazy dog.”",
          settings: { maxDurationSeconds: 120 },
        },
        answer: {},
      },
      nl: {
        question: {
          title: "Voorlezen",
          description:
            "Lees de volgende zin hardop voor en let goed op je uitspraak: “Pa’s wijze lynx bezag vroom het fikse aquaduct.”",
        },
      },
      de: {
        question: {
          title: "Vorlesen",
          description:
            "Lies den folgenden Satz laut vor und achte genau auf deine Aussprache: „Zwölf Boxkämpfer jagen Viktor quer über den großen Sylter Deich.“",
        },
      },
      es: {
        question: {
          title: "Lectura en voz alta",
          description:
            'Lee en voz alta la siguiente oración y presta atención a tu pronunciación: "El veloz murciélago hindú comía feliz cardillo y kiwi."',
        },
      },
    },
  },
  readme: {
    en: "./voice-recorder/README.md",
    nl: "./voice-recorder/README.nl.md",
    de: "./voice-recorder/README.de.md",
    es: "./voice-recorder/README.es.md",
  },
  previewImage: {
    en: "./voice-recorder/preview.png",
    nl: "./voice-recorder/preview.nl.png",
  },
});
