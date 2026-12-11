import { QuestionType } from "@examplary/apps";

export default new QuestionType({
  id: "examplary.default.persona-chat",
  name: {
    en: "Persona chat",
    nl: "Personagesprek",
    de: "Persona-Chat",
    es: "Chat con personaje",
  },
  description: {
    en: "Let the AI play a character - tutor, customer, debater - and hold a conversation with the student.",
    nl: "Laat de AI een personage spelen - docent, klant, debater - en een gesprek voeren met de leerling.",
    de: "Lassen Sie die KI eine Rolle spielen - Lehrkraft, Kundschaft, Debattierende - und ein Gespräch mit der lernenden Person führen.",
    es: "Haz que la IA interprete a un personaje (docente, cliente, debatiente) y mantenga una conversación con la persona estudiante.",
  },
  icon: "./persona-chat/icon.svg",
  components: {
    assessment: "./persona-chat/component-assessment.tsx",
    print: "./persona-chat/component-print.tsx",
    "settings-area": "./persona-chat/component-settings-area.tsx",
    results: "./persona-chat/component-results.tsx",
  },
  isAi: true,
  generation: {
    enabled: true,
    instructions: `This question type has the AI play a character (the persona) that holds a chat conversation with the student. The
full transcript is graded afterwards.

Pick the \`persona\` that fits the assignment. Only use one of the ids listed in the persona setting below; when in
doubt use \`knowledge-examiner\`.

Write \`instructions\` as HTML, in the language of the exam. The instructions are read by the AI character, never by
the student, and must always contain both of these:
1. The scenario: the situation, the subject matter and what the character should get the student to do.
2. The completion criteria: what the student has to have demonstrated before the conversation may be ended. Write
   these as a \`<ul>\` list of concrete, checkable criteria.

Do not repeat the persona description in the instructions - the persona already defines how the character behaves.
Do not write example dialogue. Keep the criteria achievable within the \`maxTurns\` message budget (roughly one
criterion per two messages).

Put the assignment for the student in the question title and description instead; the student sees those, and they
should not give away the completion criteria.
`,
  },
  grading: {
    enabled: true,
    instructions: `The answer value is the transcript of the conversation as HTML: one \`<div>\` per message, each starting with either
\`<b>student:</b>\` or \`<b>assistant:</b>\`. The \`assistant\` messages are the AI character, the \`student\` messages are
the candidate. \`answer.context.chat\` holds the same conversation as structured messages, including the AI's own
reasoning per turn.

Only grade the student's messages, against the completion criteria in the \`instructions\` setting and the question's
scoring criteria. Judge the substance of what the student demonstrated, not their typing, spelling or chat style,
unless the criteria explicitly say otherwise.

Take the course of the conversation into account: an answer that only came after heavy prompting by the character
is worth less than one the student gave unprompted. If the conversation ended because the message limit was
reached (the last AI message has \`completionReason: maxTurns\`), grade only what was actually covered and do not
penalise the student for criteria the conversation never got to.
`,
  },
  isPreviewRefreshable: true,
  timeEstimateMinutes: 10,
  index: 1,
  defaultPinned: true,
  settings: [
    {
      id: "persona",
      name: {
        en: "Persona",
        nl: "Personage",
        de: "Persona",
        es: "Personaje",
      },
      description: `The character the AI plays in the conversation. Each persona carries its own system prompt describing how it
behaves. Must be one of the option values below.
`,
      type: "enum",
      default: "knowledge-examiner",
      hidden: true,
      // Keep in sync with personas.ts
      options: [
        {
          value: "knowledge-examiner",
          label: {
            en: "Knowledge examiner",
            nl: "Kennisexaminator",
            de: "Wissensprüfung",
            es: "Examen de conocimientos",
          },
        },
        {
          value: "socratic-tutor",
          label: {
            en: "Socratic tutor",
            nl: "Socratische gespreksleider",
            de: "Sokratischer Dialog",
            es: "Diálogo socrático",
          },
        },
        {
          value: "language-tutor",
          label: {
            en: "Language tutor",
            nl: "Taaldocent",
            de: "Sprachtraining",
            es: "Tutoría de idiomas",
          },
        },
        {
          value: "conversation-partner",
          label: {
            en: "Native conversation partner",
            nl: "Moedertaalspreker",
            de: "Muttersprachliches Gespräch",
            es: "Conversación con hablantes nativos",
          },
        },
        {
          value: "math-tutor",
          label: {
            en: "Math tutor",
            nl: "Wiskundedocent",
            de: "Mathematiktraining",
            es: "Tutoría de matemáticas",
          },
        },
        {
          value: "debater",
          label: {
            en: "Debater",
            nl: "Debater",
            de: "Debatte",
            es: "Debate",
          },
        },
        {
          value: "devils-advocate",
          label: {
            en: "Devil's advocate",
            nl: "Advocaat van de duivel",
            de: "Advocatus Diaboli",
            es: "Abogado del diablo",
          },
        },
        {
          value: "curious-novice",
          label: {
            en: "Curious novice",
            nl: "Nieuwsgierige leek",
            de: "Erklären für Neugierige",
            es: "Explicar a una persona curiosa",
          },
        },
        {
          value: "quiz-master",
          label: {
            en: "Quiz master",
            nl: "Quizmaster",
            de: "Quiz",
            es: "Concurso de preguntas",
          },
        },
        {
          value: "job-interviewer",
          label: {
            en: "Job interviewer",
            nl: "Recruiter (sollicitatiegesprek)",
            de: "Vorstellungsgespräch",
            es: "Entrevista de trabajo",
          },
        },
        {
          value: "customer",
          label: {
            en: "Customer",
            nl: "Klant",
            de: "Kundengespräch",
            es: "Atención al cliente",
          },
        },
        {
          value: "client-briefing",
          label: {
            en: "Client with a brief",
            nl: "Opdrachtgever",
            de: "Auftragsklärung",
            es: "Briefing con cliente",
          },
        },
        {
          value: "patient",
          label: {
            en: "Patient",
            nl: "Patiënt",
            de: "Patientengespräch",
            es: "Atención a pacientes",
          },
        },
        {
          value: "social-work-client",
          label: {
            en: "Social work client",
            nl: "Cliënt (sociaal werk)",
            de: "Beratungsgespräch (Sozialarbeit)",
            es: "Entrevista de trabajo social",
          },
        },
        {
          value: "helpdesk-caller",
          label: {
            en: "Helpdesk caller",
            nl: "Helpdeskbeller",
            de: "Helpdesk-Anruf",
            es: "Llamada a soporte técnico",
          },
        },
        {
          value: "historical-figure",
          label: {
            en: "Historical figure",
            nl: "Historisch figuur",
            de: "Historische Persönlichkeit",
            es: "Personaje histórico",
          },
        },
        {
          value: "journalist",
          label: {
            en: "Journalist",
            nl: "Journalist",
            de: "Journalistisches Interview",
            es: "Entrevista periodística",
          },
        },
        {
          value: "lab-partner",
          label: {
            en: "Lab partner",
            nl: "Practicumpartner",
            de: "Laborpraktikum zu zweit",
            es: "Laboratorio en pareja",
          },
        },
        {
          value: "code-reviewer",
          label: {
            en: "Code reviewer",
            nl: "Codereviewer",
            de: "Code-Review",
            es: "Revisión de código",
          },
        },
        {
          value: "philosopher",
          label: {
            en: "Philosophical dialogue partner",
            nl: "Filosofische gesprekspartner",
            de: "Philosophisches Gespräch",
            es: "Diálogo filosófico",
          },
        },
        {
          value: "case-examiner",
          label: {
            en: "Case examiner",
            nl: "Casusexaminator",
            de: "Fallprüfung",
            es: "Examen de casos",
          },
        },
        {
          value: "investor",
          label: {
            en: "Investor",
            nl: "Investeerder",
            de: "Investorengespräch",
            es: "Presentación ante inversores",
          },
        },
        {
          value: "writing-coach",
          label: {
            en: "Writing coach",
            nl: "Schrijfcoach",
            de: "Schreibcoaching",
            es: "Mentoría de escritura",
          },
        },
        {
          value: "story-partner",
          label: {
            en: "Story partner",
            nl: "Verhaalpartner",
            de: "Gemeinsames Geschichtenerzählen",
            es: "Historias a dúo",
          },
        },
        {
          value: "municipal-official",
          label: {
            en: "Municipal official",
            nl: "Ambtenaar (gemeenteloket)",
            de: "Behördengespräch",
            es: "Ventanilla de atención ciudadana",
          },
        },
      ],
    },
    {
      id: "instructions",
      name: {
        en: "Instructions",
        nl: "Instructies",
        de: "Anweisungen",
        es: "Instrucciones",
      },
      description: `Instructions for the AI character, as HTML. Must describe both the scenario (the situation, the topic and what
the character should get the student to do) and the completion criteria (what the student has to have shown
before the conversation may end, as a <ul> list). Never shown to the student.
`,
      type: "string",
      hidden: true,
      required: true,
    },
    {
      id: "instructionsAiUsed",
      name: {
        en: "Instructions written with AI",
        nl: "Instructies met AI geschreven",
        de: "Anweisungen mit KI verfasst",
        es: "Instrucciones escritas con IA",
      },
      description: `Internal flag set when the teacher has used the AI button on the instructions field. Do not set this when
generating a question.
`,
      type: "boolean",
      hidden: true,
      default: false,
    },
    {
      id: "aiStarts",
      name: {
        en: "AI starts conversation",
        nl: "AI start gesprek",
        de: "KI beginnt das Gespräch",
        es: "La IA inicia la conversación",
      },
      description: `Whether the AI character sends the first message. Enable it when the scenario naturally opens with the
character speaking (an interviewer welcoming the candidate, a patient describing a complaint); leave it off when
the student is expected to open the conversation.
`,
      type: "boolean",
      default: false,
    },
    {
      id: "maxTurns",
      name: {
        en: "Maximum number of responses",
        nl: "Maximaal aantal antwoorden",
        de: "Maximale Anzahl an Antworten",
        es: "Número máximo de respuestas",
      },
      description: `The maximum number of messages the AI character may send. The conversation always ends with the AI's closing
message once this budget is used up.
`,
      type: "number",
      default: 10,
      max: 20,
      min: 2,
    },
  ],
  translations: {
    "empty-answer": {
      en: "Empty answer",
      nl: "Leeg antwoord",
      de: "Leere Antwort",
      es: "Respuesta vacía",
    },
    "persona-label": {
      en: "Persona",
      nl: "Personage",
      de: "Persona",
      es: "Personaje",
    },
    "persona-placeholder": {
      en: "Choose a persona",
      nl: "Kies een personage",
      de: "Persona auswählen",
      es: "Elegir un personaje",
    },
    "persona-help": {
      en: "The character the AI plays in the conversation.",
      nl: "Het personage dat de AI speelt in het gesprek.",
      de: "Die Rolle, die die KI im Gespräch spielt.",
      es: "El personaje que interpreta la IA en la conversación.",
    },
    "instructions-label": {
      en: "Instructions",
      nl: "Instructies",
      de: "Anweisungen",
      es: "Instrucciones",
    },
    "instructions-placeholder": {
      en: "Describe the scenario and when the conversation is complete. For example: 'Discuss the role of sunlight in photosynthesis. The conversation is complete once the student has explained the role of chlorophyll and named the reaction products.'",
      nl: "Beschrijf het scenario en wanneer het gesprek voltooid is. Bijvoorbeeld: 'Bespreek de rol van zonlicht bij fotosynthese. Het gesprek is voltooid zodra de leerling de rol van bladgroen heeft uitgelegd en de reactieproducten heeft benoemd.'",
      de: "Beschreiben Sie das Szenario und wann das Gespräch abgeschlossen ist. Zum Beispiel: 'Besprechen Sie die Rolle des Sonnenlichts bei der Photosynthese. Das Gespräch ist abgeschlossen, sobald die lernende Person die Rolle des Chlorophylls erklärt und die Reaktionsprodukte genannt hat.'",
      es: "Describe el escenario y cuándo se completa la conversación. Por ejemplo: 'Habla sobre el papel de la luz solar en la fotosíntesis. La conversación se completa cuando la persona estudiante haya explicado el papel de la clorofila y nombrado los productos de la reacción.'",
    },
    "instructions-help": {
      en: "Describe both the scenario and when the conversation is complete. The student never sees this.",
      nl: "Beschrijf zowel het scenario als wanneer het gesprek voltooid is. De leerling ziet dit nooit.",
      de: "Beschreiben Sie sowohl das Szenario als auch, wann das Gespräch abgeschlossen ist. Die lernende Person sieht dies nie.",
      es: "Describe tanto el escenario como cuándo se completa la conversación. La persona estudiante nunca ve esto.",
    },
    "ai-generate": {
      en: "Generate with AI",
      nl: "Genereer met AI",
      de: "Mit KI generieren",
      es: "Generar con IA",
    },
    "ai-improve": {
      en: "Improve with AI",
      nl: "Verbeter met AI",
      de: "Mit KI verbessern",
      es: "Mejorar con IA",
    },
    "ai-working": {
      en: "Working...",
      nl: "Bezig...",
      de: "Wird bearbeitet...",
      es: "Trabajando...",
    },
    "start-placeholder": {
      en: "Start the conversation...",
      nl: "Begin het gesprek...",
      de: "Beginne das Gespräch...",
      es: "Empieza la conversación...",
    },
    "response-placeholder": {
      en: "Type your response here...",
      nl: "Typ hier je antwoord...",
      de: "Schreibe hier deine Antwort...",
      es: "Escribe aquí tu respuesta...",
    },
    send: {
      en: "Send",
      nl: "Verzenden",
      de: "Senden",
      es: "Enviar",
    },
    completed: {
      en: "Conversation completed!",
      nl: "Gesprek voltooid!",
      de: "Gespräch abgeschlossen!",
      es: "¡Conversación completada!",
    },
    reasoning: {
      en: "Reasoning",
      nl: "Redenering",
      de: "Begründung",
      es: "Razonamiento",
    },
    "completion-reasoning": {
      en: "Completion reason",
      nl: "Voltooiingsreden",
      de: "Grund für den Abschluss",
      es: "Motivo de finalización",
    },
    "error-no-api": {
      en: "The API is not available, so we can't start the question.",
      nl: "De API is niet beschikbaar, dus we kunnen de vraag niet starten.",
      de: "Die API ist nicht verfügbar, daher können wir die Frage nicht starten.",
      es: "La API no está disponible, así que no podemos iniciar la pregunta.",
    },
    "error-no-reply": {
      en: "Something went wrong while waiting for a reply.",
      nl: "Er ging iets mis bij het wachten op een antwoord.",
      de: "Beim Warten auf eine Antwort ist etwas schiefgelaufen.",
      es: "Algo salió mal mientras se esperaba una respuesta.",
    },
    "try-again": {
      en: "Try again",
      nl: "Opnieuw proberen",
      de: "Erneut versuchen",
      es: "Intentar de nuevo",
    },
  },
  // Example question and answer per language, the Dutch merged over the English
  metadata: {
    preview: {
      en: {
        question: {
          title: "Conversation: ordering in a French café",
          description:
            "You are on holiday in France and you walk into a café. Order something to drink and to eat, and ask for the bill.",
          settings: {
            persona: "conversation-partner",
            instructions:
              "<p>Je bent de ober van een klein café in Lyon. De leerling komt binnen en moet in het Frans iets te drinken en iets te eten bestellen en daarna om de rekening vragen. Vertel niet uit jezelf wat er op de kaart staat.</p> <p>Het gesprek is voltooid zodra de leerling:</p><ul><li>een drankje heeft besteld in een volledige zin;</li><li>iets te eten heeft besteld en op een vervolgvraag heeft gereageerd;</li><li>om de rekening heeft gevraagd.</li></ul>",
            maxTurns: 8,
            aiStarts: true,
          },
        },
        answer: {
          value:
            "<div><b>assistant:</b> Bonjour ! Bienvenue au Petit Marché. Vous désirez boire quelque chose ?</div>\n<div><b>student:</b> Bonjour, je voudrais un café au lait, s'il vous plaît.</div>\n<div><b>assistant:</b> Très bien, un café au lait. Et pour manger, je vous propose quelque chose ?</div>",
          context: {
            chat: [
              {
                role: "assistant",
                content:
                  "Bonjour ! Bienvenue au Petit Marché. Vous désirez boire quelque chose ?",
                completed: false,
              },
              {
                role: "user",
                content:
                  "Bonjour, je voudrais un café au lait, s'il vous plaît.",
              },
              {
                role: "assistant",
                content:
                  "Très bien, un café au lait. Et pour manger, je vous propose quelque chose ?",
                completed: false,
              },
            ],
          },
        },
      },
      nl: {
        question: {
          title: "Gesprek: bestellen in een Frans café",
          description:
            "Je bent op vakantie in Frankrijk en loopt een café binnen. Bestel iets te drinken en te eten, en vraag om de rekening.",
        },
      },
      de: {
        question: {
          title: "Gespräch: Bestellen in einem französischen Café",
          description:
            "Du bist im Urlaub in Frankreich und gehst in ein Café. Bestelle etwas zu trinken und zu essen und bitte um die Rechnung.",
        },
      },
      es: {
        question: {
          title: "Conversación: pedir en un café francés",
          description:
            "Estás de vacaciones en Francia y entras en un café. Pide algo de beber y de comer, y pide la cuenta.",
        },
      },
    },
  },
  readme: {
    en: "./persona-chat/README.md",
    nl: "./persona-chat/README.nl.md",
    de: "./persona-chat/README.de.md",
    es: "./persona-chat/README.es.md",
  },
  previewImage: {
    en: "./persona-chat/preview.png",
    nl: "./persona-chat/preview.nl.png",
  },
});
