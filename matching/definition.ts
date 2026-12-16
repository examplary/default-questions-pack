import { QuestionType } from "@examplary/apps";

import validateQuestion from "./functions/validate-question";

const matching = new QuestionType({
  id: "examplary.expansion.matching",
  name: {
    en: "Matching",
    nl: "Combinaties",
    de: "Zuordnung",
    es: "Relacionar",
  },
  description: {
    en: "Match the correct items with their pairs from two lists.",
    nl: "Koppel de juiste items aan hun tegenhangers uit twee lijsten.",
    de: "Ordnen Sie die richtigen Elemente ihren Gegenstücken aus zwei Listen zu.",
    es: "Relaciona los elementos correctos con su pareja de dos listas.",
  },
  icon: "./matching/icon.svg",
  components: {
    assessment: "./matching/component-assessment.tsx",
    print: "./matching/component-print.tsx",
    results: "./matching/component-results.tsx",
    "settings-area": "./matching/component-settings-area.tsx",
  },
  generation: {
    enabled: true,
    instructions: `Generate settings that look like this: 
{
  "left": ["Apple", "Banana", "Grapes"],
  "right": ["Red", "Yellow", "Purple"],
  "correctAnswer": ["Apple = Red", "Banana = Yellow", "Grapes = Purple"],
  "layout": "vertical",
  "shuffle": false
}

Generate between 2 and 5 pairs. Do not include any other fields. Make sure that the left array contains unique items, and that the correctAnswer
array contains one pair for every left item, with pairs that EXACTLY match the items in the left and right arrays.
The right array needs one item for every left item, because the student can use each right item only once. If several left items have the same match,
repeat that match in the right array for each of them, e.g. "right": ["Red", "Yellow", "Red"] when both "Apple" and "Cherry" are "Red".
Put the items in the right array in a different order than their matches in the left array, since printed sheets show both lists in this exact order and the
answers should not be guessable from the item positions.

Don't add any distractors/other items in \`correctAnswer\` that are not in the \`left\` and \`right\` arrays. Don't add any items in \`left\` or \`right\` that are not in \`correctAnswer\`. 

If you want to use math in the items, use <inline-math> tags, e.g. <inline-math>x^2 + 3x + 2</inline-math>. This ensures it will be displayed with the correct formatting.
`,
  },
  scanning: {
    instructions: `The answer should be an array of strings, in the format of ["Apple = Red", "Banana = Yellow", "Grapes = Purple"].
Each string should contain exactly one \` = \`. If there are multiple \` = \` in a string, only the first one will be used as the separator between left and right.
If an answer is close to one of the pairs in the \`correctAnswer\` setting, copy over the pair from the settings, eg. if the answer is "Apple = red", it should be changed to "Apple = Red".
Only do this if the answer is very close to the pair in the settings, otherwise leave the answer as is. The order of the pairs in the answer does not matter.

The student might also use numbers and letters, referring to the printed sheet. The number represents an item from the \`left\` setting ("1" is the first item), the letter an
item from the \`right\` setting ("A" is the first item), both in the order they appear in the settings (e.g. with left items ["Apple", "Banana"] and right items
["Red", "Yellow"], "2 = A" means "Banana = Red"). In that case, convert the numbers and letters to the corresponding items from the settings. In which case, make sure to
copy over all formatting, including <p> tags etc. from the original left/right options.
Only do this if the answer is in the format of numbers and letters that correspond to the options, otherwise leave it as is.
`,
  },
  timeEstimateMinutes: 2,
  hasSimpleScoring: true,
  settings: [
    {
      id: "left",
      type: "string-array",
      name: "Left items",
      description:
        'Array containing the items shown in the left column (or top row). Example: `["Apple", "Banana"]`.',
      hidden: true,
      required: true,
    },
    {
      id: "right",
      type: "string-array",
      name: "Right items",
      description:
        'Array containing the answer options the student can match with, shown in the right column (or bottom row). Example: `["Red", "Yellow"]`.',
      hidden: true,
      required: true,
    },
    {
      id: "correctAnswer",
      type: "string-array",
      name: "Correct answer",
      description:
        'Array containing the correct pairs, where each pair is a string that contains ` = `. The text left of the ` = ` must exactly match an item from `left`, the text right of it an item from `right`. Example: `["Apple = Red", "Banana = Yellow"]`.',
      hidden: true,
      required: true,
    },
    {
      id: "layout",
      type: "enum",
      name: {
        en: "Layout",
        nl: "Layout",
        de: "Layout",
        es: "Disposición",
      },
      description:
        "The layout to use for displaying the matching question. `vertical` displays the items in two vertical columns, while `horizontal` displays them in two horizontal rows. Don't use horizontal if there are more than 3 items.",
      options: [
        {
          value: "vertical",
          label: {
            en: "Vertical",
            nl: "Verticaal",
            de: "Vertikal",
            es: "Vertical",
          },
        },
        {
          value: "horizontal",
          label: {
            en: "Horizontal",
            nl: "Horizontaal",
            de: "Horizontal",
            es: "Horizontal",
          },
        },
      ],
      default: "vertical",
    },
    {
      id: "shuffle",
      type: "boolean",
      name: {
        en: "Shuffle options",
        nl: "Willekeurige volgorde",
        de: "Optionen mischen",
        es: "Mezclar opciones",
      },
      description:
        "Whether to show the options in a random order to the student during digital assessments. If disabled, the options in both columns are shown in alphabetical order. Printed sheets always show the items in the order of the settings.",
      default: false,
    },
  ],
  responseProcessing: {
    condition: `=$join($sort($.answer.value), '|') = $join($sort($exists($.question.settings.correctAnswer) ? $.question.settings.correctAnswer : $.question.settings.pairs), '|')
`,
    testCases: [
      {
        question: {
          settings: {
            left: ["Apple", "Banana", "Grapes"],
            right: ["Red", "Yellow", "Purple"],
            correctAnswer: [
              "Apple = Red",
              "Banana = Yellow",
              "Grapes = Purple",
            ],
          },
        },
        answer: {
          value: ["Apple = Red", "Banana = Yellow", "Grapes = Purple"],
        },
        expectedOutcome: true,
      },
      {
        question: {
          settings: {
            left: ["Apple", "Banana", "Grapes"],
            right: ["Red", "Yellow", "Purple"],
            correctAnswer: [
              "Apple = Red",
              "Banana = Yellow",
              "Grapes = Purple",
            ],
          },
        },
        answer: {
          value: ["Grapes = Purple", "Apple = Red", "Banana = Yellow"],
        },
        expectedOutcome: true,
      },
      {
        question: {
          settings: {
            left: ["Apple", "Banana", "Grapes"],
            right: ["Red", "Yellow", "Purple"],
            correctAnswer: [
              "Apple = Red",
              "Banana = Yellow",
              "Grapes = Purple",
            ],
          },
        },
        answer: {
          value: ["Apple = Yellow", "Banana = Red", "Grapes = Purple"],
        },
        expectedOutcome: false,
      },
      {
        question: {
          settings: {
            left: ["Apple", "Banana", "Grapes"],
            right: ["Red", "Yellow", "Purple"],
            correctAnswer: [
              "Apple = Red",
              "Banana = Yellow",
              "Grapes = Purple",
            ],
          },
        },
        answer: {
          value: ["Apple = Red", "Banana = Yellow"],
        },
        expectedOutcome: false,
      },
      // Questions created before the left/right/correctAnswer settings only
      // have a legacy `pairs` setting, which is still supported:
      {
        question: {
          settings: {
            pairs: ["Apple = Red", "Banana = Yellow", "Grapes = Purple"],
          },
        },
        answer: {
          value: ["Grapes = Purple", "Apple = Red", "Banana = Yellow"],
        },
        expectedOutcome: true,
      },
    ],
  },
  import: {
    qti3: {
      interaction: {
        type: "MatchInteraction",
      },
      settings: {
        left: "=[$.interaction.sourceChoices.content]",
        // A target that can be matched more than once (like a category) is
        // offered once for every time it can be used
        right: `=(
  $slots := $count($.interaction.sourceChoices);
  [$.interaction.targetChoices.(
    $content := content;
    $max := $exists(matchMax) ? matchMax : 1;
    [1..($max = 0 or $max > $slots ? $slots : $max)].$content
  )]
)
`,
        correctAnswer: `=(
  $choices := $append($.interaction.sourceChoices, $.interaction.targetChoices);
  $contentOf := function($id) { $choices[identifier = $id].content };
  [$.correctResponse.(
    $ids := $split($, " ");
    $contentOf($ids[0]) & " = " & $contentOf($ids[1])
  )]
)
`,
        shuffle: "=$.interaction.shuffle = true",
      },
    },
  },
  translations: {
    pairs: {
      en: "Pairs",
      nl: "Paren",
      de: "Paare",
      es: "Parejas",
    },
    "left-column": {
      en: "Left column",
      nl: "Linker kolom",
      de: "Linke Spalte",
      es: "Columna izquierda",
    },
    "right-column": {
      en: "Right column",
      nl: "Rechter kolom",
      de: "Rechte Spalte",
      es: "Columna derecha",
    },
    "top-row": {
      en: "Top row",
      nl: "Bovenste rij",
      de: "Obere Zeile",
      es: "Fila superior",
    },
    "bottom-row": {
      en: "Bottom row",
      nl: "Onderste rij",
      de: "Untere Zeile",
      es: "Fila inferior",
    },
    "help-vertical": {
      en: "Add the correct combinations. The student will see the left column items, and must match them with the right column items.",
      nl: "Voeg de juiste combinaties toe. De leerling ziet de items in de linker kolom en moet ze koppelen aan de items in de rechter kolom.",
      de: "Fügen Sie die richtigen Zuordnungen hinzu. Die Lernenden sehen die Elemente der linken Spalte und müssen sie den Elementen der rechten Spalte zuordnen.",
      es: "Añade las combinaciones correctas. El estudiante verá los elementos de la columna izquierda y deberá relacionarlos con los de la columna derecha.",
    },
    "help-horizontal": {
      en: "Add the correct combinations. The student will see the top row items, and must match them with the bottom row items.",
      nl: "Voeg de juiste combinaties toe. De leerling ziet de items in de bovenste rij en moet ze koppelen aan de items in de onderste rij.",
      de: "Fügen Sie die richtigen Zuordnungen hinzu. Die Lernenden sehen die Elemente der oberen Zeile und müssen sie den Elementen der unteren Zeile zuordnen.",
      es: "Añade las combinaciones correctas. El estudiante verá los elementos de la fila superior y deberá relacionarlos con los de la fila inferior.",
    },
    "placeholder-item": {
      en: "Shown item...",
      nl: "Getoond item...",
      de: "Angezeigtes Element...",
      es: "Elemento mostrado...",
    },
    "placeholder-answer": {
      en: "Add an item...",
      nl: "Voeg een item toe...",
      de: "Element hinzufügen...",
      es: "Añade un elemento...",
    },
    "drag-options": {
      en: "Drag these items to the correct matches.",
      nl: "Sleep deze items naar de juiste combinaties.",
      de: "Ziehe diese Elemente zu den richtigen Zuordnungen.",
      es: "Arrastra estos elementos a las combinaciones correctas.",
    },
    "possible-answers": {
      en: "Possible answers:",
      nl: "Mogelijke antwoorden:",
      de: "Mögliche Antworten:",
      es: "Respuestas posibles:",
    },
  },
  // Example question and answer per language, the Dutch merged over the English
  metadata: {
    preview: {
      en: {
        question: {
          title: "Match the fruit to its colour",
          description:
            "Connect each fruit on the left with its colour on the right.",
          settings: {
            left: ["Apple", "Banana", "Grapes"],
            right: ["Yellow", "Purple", "Red"],
            correctAnswer: [
              "Apple = Red",
              "Banana = Yellow",
              "Grapes = Purple",
            ],
            layout: "vertical",
            shuffle: false,
          },
        },
        answer: { value: ["Apple = Red"] },
      },
      nl: {
        question: {
          title: "Koppel het fruit aan de kleur",
          description:
            "Verbind elke fruitsoort links met de bijbehorende kleur rechts.",
          settings: {
            left: ["Appel", "Banaan", "Druiven"],
            right: ["Geel", "Paars", "Rood"],
            correctAnswer: ["Appel = Rood", "Banaan = Geel", "Druiven = Paars"],
          },
        },
        answer: { value: ["Appel = Rood"] },
      },
      de: {
        question: {
          title: "Ordne das Obst der Farbe zu",
          description:
            "Verbinde jede Obstsorte links mit der passenden Farbe rechts.",
          settings: {
            left: ["Apfel", "Banane", "Trauben"],
            right: ["Gelb", "Lila", "Rot"],
            correctAnswer: ["Apfel = Rot", "Banane = Gelb", "Trauben = Lila"],
          },
        },
        answer: { value: ["Apfel = Rot"] },
      },
      es: {
        question: {
          title: "Relaciona la fruta con su color",
          description:
            "Une cada fruta de la izquierda con su color de la derecha.",
          settings: {
            left: ["Manzana", "Banana", "Uvas"],
            right: ["Amarillo", "Morado", "Rojo"],
            correctAnswer: [
              "Manzana = Rojo",
              "Banana = Amarillo",
              "Uvas = Morado",
            ],
          },
        },
        answer: { value: ["Manzana = Rojo"] },
      },
    },
  },
  readme: {
    en: "./matching/README.md",
    nl: "./matching/README.nl.md",
    de: "./matching/README.de.md",
    es: "./matching/README.es.md",
  },
  previewImage: {
    en: "./matching/preview.png",
    nl: "./matching/preview.nl.png",
  },
});

matching.addValidator(validateQuestion);

export default matching;
