import { QuestionType } from "@examplary/apps";

import responseProcessing from "./response-processing";

export default new QuestionType({
  id: "examplary.expansion.sentence-analysis",
  name: {
    en: "Sentence analysis",
    nl: "Zin ontleden",
    de: "Satzanalyse",
    es: "Análisis sintáctico",
  },
  description: {
    en: "Let students split a Dutch sentence into sentence parts, label each part, and mark the finite verb.",
    nl: "Laat leerlingen een Nederlandse zin in zinsdelen verdelen, elk zinsdeel benoemen en de persoonsvorm markeren.",
    de: "Lassen Sie Lernende einen niederländischen Satz in Satzglieder zerlegen, jedes Satzglied benennen und das finite Verb markieren.",
    es: "Haz que los estudiantes dividan una oración en neerlandés en partes, nombren cada parte y marquen el verbo conjugado.",
  },
  icon: "./sentence-analysis/icon.svg",
  components: {
    assessment: "./sentence-analysis/component-assessment.tsx",
    print: "./sentence-analysis/component-print.tsx",
    results: "./sentence-analysis/component-results.tsx",
    "settings-area": "./sentence-analysis/component-settings-area.tsx",
  },
  hasSimpleScoring: true,
  generation: {
    enabled: true,
    instructions: `Use this question type for Dutch "redekundig ontleden": students split one sentence into contiguous zinsdelen, assign a label to each segment, and optionally mark the persoonsvorm.

Generate settings in this shape:
{
  "sentence": "Vandaag maken wij de jaarplanner voor klas 2.",
  "enabledLabels": ["BWB", "WG", "OW", "LV"],
  "requirePersoonsvorm": true,
  "correctAnswer": {
    "raw": "Vandaag maken wij de jaarplanner voor klas 2.",
    "tokens": [
      {"index": 0, "text": "Vandaag", "start": 0, "end": 7}
    ],
    "segments": [
      {"startToken": 0, "endToken": 0, "label": "BWB"},
      {"startToken": 1, "endToken": 1, "label": "WG"},
      {"startToken": 2, "endToken": 2, "label": "OW"},
      {"startToken": 3, "endToken": 4, "label": "LV"},
      {"startToken": 5, "endToken": 7, "label": "BWB"}
    ],
    "persoonsvorm": {"startToken": 1, "endToken": 1}
  }
}

Tokens are the sentence split on whitespace, so punctuation stays attached to the word before it ("2." in the example is one token). List every token in \`tokens\`. The correctAnswer must be a gapless ordered partition of all tokens. Token indices are zero-based. Use only these labels: OW, WG, NG, LV, MV, VV, BWB, BVB, DB, VW. Keep enabledLabels to the labels that occur in the sentence. The persoonsvorm is a token range, usually one token inside WG or NG. Use null for persoonsvorm only when requirePersoonsvorm is false. Prefer one clear single-clause Dutch sentence.
`,
  },
  grading: {
    enabled: true,
    instructions: `The answer value is a string array. Segment entries use "startToken-endToken:LABEL", for example "3-4:LV". The persoonsvorm entry uses "PV:startToken-endToken", for example "PV:1-1". The richer parsed object may also be present at answer.context.parse.

Award credit per model segment when the student's segment has exactly the same startToken/endToken and the same label. Award persoonsvorm credit when the token range matches exactly. Treat missing labels as incorrect. If the student's parse is a defensible grammatical alternative, mention that in feedback and suggest teacher review rather than marking it automatically wrong.
`,
  },
  scanning: {
    instructions: `Convert the student's handwritten or printed sentence analysis into a string array answer value.

The expected answer value format is:
["startToken-endToken:LABEL", "startToken-endToken:LABEL", "PV:startToken-endToken"]

Use the question settings sentence/correctAnswer tokens as the token index source. Tokens are the sentence split on whitespace, with punctuation attached to the word before it. Token indices are zero-based and must refer to the original sentence tokens, not to character positions. Segment entries must be ordered from left to right and must form the student's observed segmentation. A segment entry contains the inclusive token range, then a colon, then the zinsdeel label code.

Valid label codes are OW, WG, NG, LV, MV, VV, BWB, BVB, DB, and VW. If the student wrote the full Dutch label, convert it to the code:
Onderwerp = OW; Werkwoordelijk gezegde = WG; Naamwoordelijk gezegde = NG; Lijdend voorwerp = LV; Meewerkend voorwerp = MV; Voorzetselvoorwerp = VV; Bijwoordelijke bepaling = BWB; Bijvoeglijke bepaling = BVB; Dubbelverbonden bepaling = DB; Voegwoord = VW.

If the student marked the persoonsvorm, add one final entry in the format "PV:startToken-endToken". Usually this is one token, for example "PV:1-1". If the question does not require the persoonsvorm or the student did not mark it, omit the PV entry.

Return only the string array. Do not include explanations, JSON objects, token text, comments, confidence scores, or markdown. Example for "Vandaag maken wij de jaarplanner voor klas 2.": ["0-0:BWB", "1-1:WG", "2-2:OW", "3-4:LV", "5-7:BWB", "PV:1-1"].
`,
  },
  timeEstimateMinutes: 4,
  settings: [
    {
      id: "sentence",
      type: "string",
      name: {
        en: "Sentence",
        nl: "Zin",
        de: "Satz",
        es: "Oración",
      },
      description: "The single Dutch sentence the student should analyse.",
      hidden: true,
      required: true,
    },
    {
      id: "enabledLabels",
      type: "string-array",
      name: {
        en: "Enabled labels",
        nl: "Beschikbare zinsdelen",
        de: "Verfügbare Labels",
        es: "Etiquetas disponibles",
      },
      description:
        "Array of zinsdeel codes the student may choose from. Use only OW, WG, NG, LV, MV, VV, BWB, BVB, DB, VW.",
      hidden: true,
      required: true,
      default: ["OW", "WG", "LV", "BWB"],
    },
    {
      id: "requirePersoonsvorm",
      type: "boolean",
      name: {
        en: "Mark finite verb",
        nl: "Persoonsvorm markeren",
        de: "Finites Verb markieren",
        es: "Marcar el verbo conjugado",
      },
      description: "Whether the student must underline the persoonsvorm.",
      default: true,
    },
    {
      id: "correctAnswer",
      type: "string",
      name: {
        en: "Model answer",
        nl: "Modelantwoord",
        de: "Musterlösung",
        es: "Respuesta modelo",
      },
      description:
        "SentenceParse JSON containing tokens, ordered gapless segments, labels, and persoonsvorm. This field is hidden from the student-facing front-end.",
      hidden: true,
      required: true,
    },
  ],
  responseProcessing,
  export: {
    qti3: {
      interaction: {
        type: "PortableCustomInteraction",
        options: {
          data: "=$.question.settings",
        },
      },
    },
  },
  translations: {
    sentence: {
      en: "Sentence to analyze",
      nl: "Zin om te ontleden",
      de: "Zu analysierender Satz",
      es: "Oración para analizar",
    },
    "sentence-placeholder": {
      en: "The quick fox jumps over the lazy dog.",
      nl: "De snelle vos springt over de luie hond.",
      de: "Der schnelle Fuchs springt über den faulen Hund.",
      es: "El zorro rápido salta sobre el perro perezoso.",
    },
    "enabled-labels": {
      en: "Labels students can choose",
      nl: "Zinsdelen die leerlingen kunnen kiezen",
      de: "Labels, die Lernende auswählen können",
      es: "Etiquetas que los estudiantes pueden elegir",
    },
    "require-pv": {
      en: "Student must mark the persoonsvorm",
      nl: "Leerling moet de persoonsvorm markeren",
      de: "Lernende müssen das finite Verb markieren",
      es: "El estudiante debe marcar el verbo conjugado",
    },
    "model-answer": {
      en: "Model answer",
      nl: "Modelantwoord",
      de: "Musterlösung",
      es: "Respuesta modelo",
    },
    "reset-parse": {
      en: "Reset",
      nl: "Reset",
      de: "Zurücksetzen",
      es: "Restablecer",
    },
    "ai-parse": {
      en: "Analyse with AI",
      nl: "Ontleed met AI",
      de: "Mit KI analysieren",
      es: "Analizar con IA",
    },
    "ai-working": {
      en: "Analysing...",
      nl: "Bezig met ontleden...",
      de: "Wird analysiert...",
      es: "Analizando...",
    },
    "assessment-help": {
      en: "Click to split segments, then select a label for each segment.",
      nl: "Klik om zinsdelen te splitsen, en selecteer daarna een label voor elk segment.",
      de: "Klicke, um Satzglieder zu trennen, und wähle dann für jedes Satzglied ein Label aus.",
      es: "Haz clic para dividir los segmentos y luego selecciona una etiqueta para cada segmento.",
    },
    "no-label": {
      en: "No label",
      nl: "Geen label",
      de: "Kein Label",
      es: "Sin etiqueta",
    },
    "toggle-boundary": {
      en: "Split or merge here",
      nl: "Hier splitsen of samenvoegen",
      de: "Hier trennen oder verbinden",
      es: "Dividir o unir aquí",
    },
    "split-boundary": {
      en: "Split",
      nl: "Splits",
      de: "Trennen",
      es: "Dividir",
    },
    "merge-boundary": {
      en: "Merge",
      nl: "Samenvoegen",
      de: "Verbinden",
      es: "Unir",
    },
    "toggle-pv": {
      en: "Mark as finite verb",
      nl: "Markeer als persoonsvorm",
      de: "Als finites Verb markieren",
      es: "Marcar como verbo conjugado",
    },
    "pv-help": {
      en: "Click the finite verb to underline it.",
      nl: "Klik op de persoonsvorm om die te onderstrepen.",
      de: "Klicke auf das finite Verb, um es zu unterstreichen.",
      es: "Haz clic en el verbo conjugado para subrayarlo.",
    },
    persoonsvorm: {
      en: "Finite verb",
      nl: "Persoonsvorm",
      de: "Finites Verb",
      es: "Verbo conjugado",
    },
    "no-pv": {
      en: "not marked",
      nl: "niet gemarkeerd",
      de: "nicht markiert",
      es: "sin marcar",
    },
    "correct-label": {
      en: "Correct label",
      nl: "Juist label",
      de: "Richtiges Label",
      es: "Etiqueta correcta",
    },
    "correct-pv": {
      en: "Correct finite verb",
      nl: "Juiste persoonsvorm",
      de: "Richtiges finites Verb",
      es: "Verbo conjugado correcto",
    },
    "missing-sentence": {
      en: "Add a sentence before students can answer this question.",
      nl: "Voeg een zin toe voordat leerlingen deze vraag kunnen beantwoorden.",
      de: "Fügen Sie einen Satz hinzu, bevor Lernende diese Frage beantworten können.",
      es: "Añade una oración antes de que los estudiantes puedan responder esta pregunta.",
    },
    "print-instructions": {
      en: "Split the sentence into sentence parts, label each part, and underline the finite verb.",
      nl: "Verdeel de zin in zinsdelen, benoem elk zinsdeel en onderstreep de persoonsvorm.",
      de: "Teile den Satz in Satzglieder, benenne jedes Satzglied und unterstreiche das finite Verb.",
      es: "Divide la oración en partes, nombra cada parte y subraya el verbo conjugado.",
    },
  },
  // Example question and answer per language, the Dutch merged over the English
  metadata: {
    preview: {
      en: {
        question: {
          title: "Redekundig ontleden",
          description:
            "Verdeel de zin in zinsdelen, benoem elk zinsdeel en markeer de persoonsvorm.",
          settings: {
            sentence: "Vandaag maken wij de jaarplanner voor klas 2.",
            enabledLabels: ["BWB", "WG", "OW", "LV"],
            requirePersoonsvorm: true,
            correctAnswer: {
              raw: "Vandaag maken wij de jaarplanner voor klas 2.",
              tokens: [
                { index: 0, text: "Vandaag", start: 0, end: 7 },
                { index: 1, text: "maken", start: 8, end: 13 },
                { index: 2, text: "wij", start: 14, end: 17 },
                { index: 3, text: "de", start: 18, end: 20 },
                { index: 4, text: "jaarplanner", start: 21, end: 32 },
                { index: 5, text: "voor", start: 33, end: 37 },
                { index: 6, text: "klas", start: 38, end: 42 },
                { index: 7, text: "2.", start: 43, end: 45 },
              ],
              segments: [
                { startToken: 0, endToken: 0, label: "BWB" },
                { startToken: 1, endToken: 1, label: "WG" },
                { startToken: 2, endToken: 2, label: "OW" },
                { startToken: 3, endToken: 4, label: "LV" },
                { startToken: 5, endToken: 7, label: "BWB" },
              ],
              persoonsvorm: { startToken: 1, endToken: 1 },
            },
          },
        },
        answer: { value: ["0-0:BWB", "1-1:WG", "2-2:OW", "3-7:", "PV:1-1"] },
      },
    },
  },
  readme: {
    en: "./sentence-analysis/README.md",
    nl: "./sentence-analysis/README.nl.md",
    de: "./sentence-analysis/README.de.md",
    es: "./sentence-analysis/README.es.md",
  },
  previewImage: {
    en: "./sentence-analysis/preview.png",
    nl: "./sentence-analysis/preview.nl.png",
  },
});
