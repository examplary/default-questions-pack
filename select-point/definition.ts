import { QuestionType } from "@examplary/apps";

import responseProcessing from "./response-processing";

export default new QuestionType({
  id: "examplary.expansion.select-point",
  name: {
    en: "Select point",
    nl: "Punt aanwijzen",
    de: "Punkt markieren",
    es: "Señalar un punto",
  },
  description: {
    en: "Students click the right spot on an image, like a place on a map.",
    nl: "Leerlingen klikken op de juiste plek in een afbeelding, zoals een plaats op een kaart.",
    de: "Lernende klicken auf die richtige Stelle in einem Bild, zum Beispiel auf einen Ort auf einer Karte.",
    es: "Los estudiantes hacen clic en el lugar correcto de una imagen, como un lugar en un mapa.",
  },
  icon: "./select-point/icon.svg",
  components: {
    assessment: "./select-point/component-assessment.tsx",
    print: "./select-point/component-print.tsx",
    results: "./select-point/component-results.tsx",
    "settings-area": "./select-point/component-settings-area.tsx",
  },
  generation: {
    enabled: false,
  },
  scanning: {
    instructions: `The answer should be an array of strings, one "x,y" string for each point the student marked on the image, in the
coordinates of the \`width\` and \`height\` settings (or the image's own size), e.g. ["191,393"].
`,
  },
  timeEstimateMinutes: 1,
  hasSimpleScoring: true,
  settings: [
    {
      id: "image",
      type: "string",
      name: "Image",
      description: "URL of the image the student clicks on.",
      hidden: true,
      required: true,
    },
    {
      id: "imageDescription",
      type: "string",
      name: "Image description",
      description:
        "Optional text alternative for the image, read out by screen readers. It should not give away the answer.",
      hidden: true,
    },
    {
      id: "width",
      type: "number",
      name: "Width",
      description:
        "Optional width of the image's coordinate space, which points and areas are given in. Defaults to the image's own width.",
      hidden: true,
    },
    {
      id: "height",
      type: "number",
      name: "Height",
      description:
        "Optional height of the image's coordinate space. Defaults to the image's own height.",
      hidden: true,
    },
    {
      id: "areas",
      type: "custom",
      name: "Correct areas",
      description:
        'The areas the student has to click, e.g. `[{"shape": "circle", "coords": [191, 393, 10]}]`. A circle has coords [x, y, radius], a rect [left, top, right, bottom].',
      hidden: true,
      required: true,
      schema: {
        type: "array",
        items: {
          type: "object",
          required: ["shape", "coords"],
          properties: {
            shape: {
              type: "string",
              enum: ["circle", "rect"],
            },
            coords: {
              type: "array",
              description:
                "For a circle [x, y, radius], for a rect [left, top, right, bottom], in the image's coordinate space.",
              items: {
                type: "number",
              },
            },
          },
        },
      },
    },
    {
      id: "maxChoices",
      type: "number",
      name: {
        en: "Maximum number of points",
        nl: "Maximaal aantal punten",
        de: "Maximale Anzahl an Punkten",
        es: "Número máximo de puntos",
      },
      description:
        "The number of points a student can place at most, 0 for no limit.",
      min: 0,
      default: 1,
    },
  ],
  responseProcessing,
  import: {
    qti3: {
      interaction: {
        type: "SelectPointInteraction",
      },
      settings: {
        image: "=$.interaction.object.data",
        width: "=$.interaction.object.width",
        height: "=$.interaction.object.height",
        areas:
          "=[$.response.areaMapping.entries[shape in ['circle', 'rect']].{ 'shape': shape, 'coords': $map($split(coords, ','), $number) }]",
        maxChoices: "=$.interaction.maxChoices",
      },
    },
  },
  translations: {
    image: {
      en: "Image",
      nl: "Afbeelding",
      de: "Bild",
      es: "Imagen",
    },
    help: {
      en: "Click the image to add an area students have to click, and click an area to remove it.",
      nl: "Klik op de afbeelding om een gebied toe te voegen waar leerlingen op moeten klikken, en klik op een gebied om het te verwijderen.",
      de: "Klicken Sie auf das Bild, um einen Bereich hinzuzufügen, auf den Lernende klicken müssen, und klicken Sie auf einen Bereich, um ihn zu entfernen.",
      es: "Haz clic en la imagen para añadir un área en la que los estudiantes deban hacer clic, y haz clic en un área para quitarla.",
    },
    "upload-image": {
      en: "Upload image",
      nl: "Afbeelding uploaden",
      de: "Bild hochladen",
      es: "Subir imagen",
    },
    "change-image": {
      en: "Change image",
      nl: "Afbeelding wijzigen",
      de: "Bild ändern",
      es: "Cambiar imagen",
    },
    "add-description": {
      en: "Add description",
      nl: "Beschrijving toevoegen",
    },
    "edit-description": {
      en: "Edit description",
      nl: "Beschrijving bewerken",
    },
    "image-description": {
      en: "Image description",
      nl: "Beschrijving van de afbeelding",
    },
    "image-description-help": {
      en: "Screen readers read this out instead of the image. Don't give away the answer.",
      nl: "Schermlezers lezen dit voor in plaats van de afbeelding. Verklap het antwoord niet.",
    },
    "place-point-instructions": {
      en: "Use the arrow keys to move the crosshair, and press Enter to place a point. Hold Shift to move faster.",
      nl: "Gebruik de pijltjestoetsen om het vizier te verplaatsen, en druk op Enter om een punt te plaatsen. Houd Shift ingedrukt om sneller te gaan.",
    },
    position: {
      en: "{{x}}% from the left, {{y}}% from the top",
      nl: "{{x}}% van links, {{y}}% van boven",
    },
    placed: {
      en: "Point placed at {{x}}% from the left, {{y}}% from the top",
      nl: "Punt geplaatst op {{x}}% van links, {{y}}% van boven",
    },
    "your-points": {
      en: "Your points",
      nl: "Jouw punten",
    },
    "point-position": {
      en: "Point {{number}}: {{x}}% from the left, {{y}}% from the top",
      nl: "Punt {{number}}: {{x}}% van links, {{y}}% van boven",
    },
    "remove-point": {
      en: "Remove point {{number}}",
      nl: "Punt {{number}} verwijderen",
    },
  },
  // Example question and answer per language, the Dutch merged over the English
  metadata: {
    preview: {
      en: {
        question: {
          title: "Population density",
          description:
            "Click the country in Europe with the highest population density.",
          settings: {
            image: "https://mirri.link/QlItU4i3-",
            width: 600,
            height: 513,
            areas: [{ shape: "circle", coords: [191, 393, 10] }],
            maxChoices: 1,
          },
        },
        answer: { value: ["192,391"] },
      },
      nl: {
        question: {
          title: "Bevolkingsdichtheid",
          description:
            "Klik op het land in Europa met de hoogste bevolkingsdichtheid.",
        },
      },
      de: {
        question: {
          title: "Bevölkerungsdichte",
          description:
            "Klicke auf das Land in Europa mit der höchsten Bevölkerungsdichte.",
        },
      },
      es: {
        question: {
          title: "Densidad de población",
          description:
            "Haz clic en el país de Europa con la mayor densidad de población.",
        },
      },
    },
  },
  readme: {
    en: "./select-point/README.md",
    nl: "./select-point/README.nl.md",
    de: "./select-point/README.de.md",
    es: "./select-point/README.es.md",
  },
  previewImage: {
    en: "./select-point/preview.png",
    nl: "./select-point/preview.nl.png",
  },
});
