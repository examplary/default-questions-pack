import { QuestionType } from "@examplary/apps";

export default new QuestionType({
  id: "examplary.expansion.sequence",
  name: {
    en: "Sequence",
    nl: "Volgorde",
    de: "Reihenfolge",
    es: "Ordenar",
  },
  description: {
    en: "Arrange items in the correct order.",
    nl: "Zet items in de juiste volgorde.",
    de: "Ordnen Sie Elemente in die richtige Reihenfolge.",
    es: "Ordena los elementos en el orden correcto.",
  },
  icon: "./sequence/icon.svg",
  components: {
    assessment: "./sequence/component-assessment.tsx",
    print: "./sequence/component-print.tsx",
    results: "./sequence/component-results.tsx",
    "settings-area": "./sequence/component-settings-area.tsx",
  },
  generation: {
    enabled: true,
    instructions: `Generate settings that look like this: {"options": ["First", "Second", "Third", "Fourth", "Fifth"]}.
where \`options\` contains the items that the student should rearrange (can contain simple HTML markup), in the correct order.
`,
  },
  scanning: {
    instructions: `The answer should be an array of strings, in the format of ["First", "Second", "Third", "Fourth", "Fifth"].
Each value should exactly match one of the options specified in the settings, including punctuation and capitalisation. If the answer is close to one of the options, change it to match the option exactly. Only do this if the answer is very close to the option, otherwise leave it as is. The order of the answers is what gets scored, so keep the order the student specified, even when it is wrong.
The student might instead use letters to specify their answer, eg. 'A' for the first option (index 0), 'B' for the second (index 1), etc. In that case, convert the letters to the corresponding options, keeping the order in which the student wrote them. Only do this if the answer is in the format of letters that correspond to the options, otherwise leave it as is.
`,
  },
  timeEstimateMinutes: 2,
  hasSimpleScoring: true,
  settings: [
    {
      id: "options",
      type: "string-array",
      name: "Options",
      description:
        "The items that the student should rearrange, in the correct order. Can contain simple HTML markup.",
      hidden: true,
      required: true,
    },
  ],
  responseProcessing: {
    condition: `=$join($.answer.value, '|') = $join($.question.settings.options, '|')
`,
    testCases: [
      {
        question: {
          settings: {
            options: ["First", "Second", "Third", "Fourth", "Fifth"],
          },
        },
        answer: {
          value: ["First", "Second", "Third", "Fourth", "Fifth"],
        },
        expectedOutcome: true,
      },
      {
        question: {
          settings: {
            options: ["First", "Second", "Third", "Fourth", "Fifth"],
          },
        },
        answer: {
          value: ["First", "Third", "Second", "Fourth", "Fifth"],
        },
        expectedOutcome: false,
      },
      {
        question: {
          settings: {
            options: ["First", "Second", "Third", "Fourth", "Fifth"],
          },
        },
        answer: {
          value: ["First", "Second", "Third", "Fifth", "Fourth"],
        },
        expectedOutcome: false,
      },
      {
        question: {
          settings: {
            options: ["First", "Second", "Third", "Fourth", "Fifth"],
          },
        },
        answer: {
          value: ["Fifth", "Fourth", "Third", "Second", "First"],
        },
        expectedOutcome: false,
      },
    ],
  },
  export: {
    qti3: {
      interaction: {
        type: "OrderInteraction",
        options: {
          choices:
            "=$map($.question.settings.options, function($option, $index) { { 'identifier': $option, 'content': $option } })",
        },
      },
      // TODO: specify response processing?
    },
  },
  import: {
    qti3: {
      interaction: {
        type: "OrderInteraction",
      },
      settings: {
        // Options are stored in the correct order, as the response
        // processing scores against them
        options: `=(
  $ids := $.correctResponse;
  $choices := $.interaction.choices;
  $ordered := $append(
    [$ids.($id := $; $choices[identifier = $id][0])],
    [$choices[$not(identifier in $ids)]]
  );
  [$ordered.(content ?? '')]
)
`,
      },
    },
  },
  translations: {
    options: {
      en: "Items to arrange",
      nl: "Items om te rangschikken",
      de: "Zu ordnende Elemente",
      es: "Elementos para ordenar",
    },
    help: {
      en: "Arrange the items in the correct order. They will be shown in a random order to the student.",
      nl: "Rangschik de items in de juiste volgorde. Ze worden in een willekeurige volgorde aan de student getoond.",
      de: "Ordnen Sie die Elemente in der richtigen Reihenfolge an. Den Lernenden werden sie in zufälliger Reihenfolge angezeigt.",
      es: "Ordena los elementos en el orden correcto. Se mostrarán al estudiante en orden aleatorio.",
    },
    placeholder: {
      en: "Type option...",
      nl: "Typ optie...",
      de: "Option eingeben...",
      es: "Escribe una opción...",
    },
    insert: {
      en: "Add item",
      nl: "Item toevoegen",
      de: "Element hinzufügen",
      es: "Añadir elemento",
    },
    "move-up": {
      en: "Move item {{position}} up",
      nl: "Verplaats item {{position}} omhoog",
      de: "Element {{position}} nach oben verschieben",
      es: "Mover el elemento {{position}} hacia arriba",
    },
    "move-down": {
      en: "Move item {{position}} down",
      nl: "Verplaats item {{position}} omlaag",
      de: "Element {{position}} nach unten verschieben",
      es: "Mover el elemento {{position}} hacia abajo",
    },
    "drag-instructions": {
      en: "To pick up an item, press space or enter. Use the arrow keys to move it, then press space or enter again to drop it, or escape to cancel.",
      nl: "Druk op spatie of enter om een item op te pakken. Gebruik de pijltjestoetsen om het te verplaatsen en druk nogmaals op spatie of enter om het neer te zetten, of op escape om te annuleren.",
      de: "Drücke die Leertaste oder die Eingabetaste, um ein Element aufzunehmen. Bewege es mit den Pfeiltasten und drücke erneut die Leertaste oder die Eingabetaste, um es abzulegen, oder die Escape-Taste, um abzubrechen.",
      es: "Para recoger un elemento, usa la barra espaciadora o Enter. Usa las teclas de flecha para moverlo y vuelve a usar la barra espaciadora o Enter para soltarlo, o Escape para cancelar.",
    },
    "drag-start": {
      en: "Picked up item {{position}} of {{total}}.",
      nl: "Item {{position}} van {{total}} opgepakt.",
      de: "Element {{position}} von {{total}} aufgenommen.",
      es: "Elemento {{position}} de {{total}} recogido.",
    },
    "drag-over": {
      en: "Item is now at position {{position}} of {{total}}.",
      nl: "Item staat nu op positie {{position}} van {{total}}.",
      de: "Das Element steht jetzt an Position {{position}} von {{total}}.",
      es: "El elemento está ahora en la posición {{position}} de {{total}}.",
    },
    "drag-end": {
      en: "Item dropped at position {{position}} of {{total}}.",
      nl: "Item neergezet op positie {{position}} van {{total}}.",
      de: "Element an Position {{position}} von {{total}} abgelegt.",
      es: "Elemento soltado en la posición {{position}} de {{total}}.",
    },
    "drag-cancel": {
      en: "Moving cancelled. The item is back at position {{position}} of {{total}}.",
      nl: "Verplaatsen geannuleerd. Het item staat weer op positie {{position}} van {{total}}.",
      de: "Verschieben abgebrochen. Das Element steht wieder an Position {{position}} von {{total}}.",
      es: "Movimiento cancelado. El elemento vuelve a estar en la posición {{position}} de {{total}}.",
    },
  },
  // Example question and answer per language, the Dutch merged over the English
  metadata: {
    preview: {
      en: {
        question: {
          title: "Order the events",
          description:
            "Arrange these historical events in chronological order.",
          settings: {
            options: [
              "Fall of the Western Roman Empire",
              "The Crusades",
              "The Renaissance",
              "The French Revolution",
              "World War I",
            ],
          },
        },
        answer: {
          value: [
            "Fall of the Western Roman Empire",
            "The Crusades",
            "The Renaissance",
            "The French Revolution",
            "World War I",
          ],
        },
      },
      nl: {
        question: {
          title: "Zet de gebeurtenissen op volgorde",
          description:
            "Zet deze historische gebeurtenissen in chronologische volgorde.",
          settings: {
            options: [
              "Val van het West-Romeinse Rijk",
              "De kruistochten",
              "De renaissance",
              "De Franse Revolutie",
              "De Eerste Wereldoorlog",
            ],
          },
        },
        answer: {
          value: [
            "Val van het West-Romeinse Rijk",
            "De kruistochten",
            "De renaissance",
            "De Franse Revolutie",
            "De Eerste Wereldoorlog",
          ],
        },
      },
      de: {
        question: {
          title: "Bringe die Ereignisse in die richtige Reihenfolge",
          description:
            "Ordne diese historischen Ereignisse in chronologischer Reihenfolge an.",
          settings: {
            options: [
              "Untergang des Weströmischen Reichs",
              "Die Kreuzzüge",
              "Die Renaissance",
              "Die Französische Revolution",
              "Der Erste Weltkrieg",
            ],
          },
        },
        answer: {
          value: [
            "Untergang des Weströmischen Reichs",
            "Die Kreuzzüge",
            "Die Renaissance",
            "Die Französische Revolution",
            "Der Erste Weltkrieg",
          ],
        },
      },
      es: {
        question: {
          title: "Ordena los acontecimientos",
          description:
            "Ordena estos acontecimientos históricos en orden cronológico.",
          settings: {
            options: [
              "Caída del Imperio romano de Occidente",
              "Las cruzadas",
              "El Renacimiento",
              "La Revolución francesa",
              "La Primera Guerra Mundial",
            ],
          },
        },
        answer: {
          value: [
            "Caída del Imperio romano de Occidente",
            "Las cruzadas",
            "El Renacimiento",
            "La Revolución francesa",
            "La Primera Guerra Mundial",
          ],
        },
      },
    },
  },
  readme: {
    en: "./sequence/README.md",
    nl: "./sequence/README.nl.md",
    de: "./sequence/README.de.md",
    es: "./sequence/README.es.md",
  },
  previewImage: {
    en: "./sequence/preview.png",
    nl: "./sequence/preview.nl.png",
  },
});
