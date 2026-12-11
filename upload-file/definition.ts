import { QuestionType } from "@examplary/apps";

export default new QuestionType({
  id: "examplary.expansion.upload-file",
  name: {
    en: "Upload file",
    nl: "Upload bestand",
    de: "Datei hochladen",
    es: "Subir archivo",
  },
  description: {
    en: "Requires student to upload a file.",
    nl: "Vraagt de student om een bestand te uploaden.",
    de: "Lernende müssen eine Datei hochladen.",
    es: "El estudiante debe subir un archivo.",
  },
  icon: "./upload-file/icon.svg",
  components: {
    assessment: "./upload-file/component-assessment.tsx",
    results: "./upload-file/component-results.tsx",
  },
  generation: {
    enabled: true,
  },
  grading: {
    enabled: true,
    instructions: `The answer value is an array of \`[url, name]\` for the file the student uploaded. The file itself is attached to the end of this prompt, so grade its contents directly rather than following the link.
`,
    fileInputs: "=answer.value[0]",
  },
  timeEstimateMinutes: 20,
  settings: [
    {
      id: "acceptFileTypes",
      type: "enum",
      name: {
        en: "Accepted file types",
        nl: "Geaccepteerde bestandstypen",
        de: "Zulässige Dateitypen",
        es: "Tipos de archivo aceptados",
      },
      description:
        "The types of files that students are allowed to upload. Should be one of the enum values specified below.",
      options: [
        {
          value: "*/*",
          label: {
            en: "All file types",
            nl: "Alle bestandstypen",
            de: "Alle Dateitypen",
            es: "Todos los tipos de archivo",
          },
        },
        {
          value: "application/pdf",
          label: {
            en: "Only PDF documents",
            nl: "Alleen PDF-documenten",
            de: "Nur PDF-Dokumente",
            es: "Solo documentos PDF",
          },
        },
        {
          value:
            ".doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          label: {
            en: "Only Word documents",
            nl: "Alleen Word-documenten",
            de: "Nur Word-Dokumente",
            es: "Solo documentos de Word",
          },
        },
        {
          value:
            ".xlsx,.xlsm,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel.sheet.macroEnabled.12",
          label: {
            en: "Only Excel spreadsheets",
            nl: "Alleen Excel-spreadsheets",
            de: "Nur Excel-Tabellen",
            es: "Solo hojas de cálculo de Excel",
          },
        },
        {
          value:
            ".pptx,application/vnd.openxmlformats-officedocument.presentationml.presentation",
          label: {
            en: "Only PowerPoint presentations",
            nl: "Alleen PowerPoint-presentaties",
            de: "Nur PowerPoint-Präsentationen",
            es: "Solo presentaciones de PowerPoint",
          },
        },
        {
          value: "image/*",
          label: {
            en: "Only images",
            nl: "Alleen afbeeldingen",
            de: "Nur Bilder",
            es: "Solo imágenes",
          },
        },
      ],
      default: "*/*",
    },
  ],
  export: {
    qti3: {
      interaction: {
        type: "UploadInteraction",
        options: {
          type: "=$.question.settings.acceptFileTypes",
        },
      },
    },
  },
  translations: {
    "select-file": {
      en: "Select a file",
      nl: "Selecteer een bestand",
      de: "Datei auswählen",
      es: "Selecciona un archivo",
    },
    uploading: {
      en: "Uploading...",
      nl: "Uploaden...",
      de: "Wird hochgeladen...",
      es: "Subiendo...",
    },
    "remove-file": {
      en: "Remove file",
      nl: "Verwijder bestand",
      de: "Datei entfernen",
      es: "Quitar archivo",
    },
  },
  // Example question and answer per language, the Dutch merged over the English
  metadata: {
    preview: {
      en: {
        question: {
          title: "Lab report",
          description:
            "Upload your completed lab report for the titration experiment as a PDF file.",
          settings: {},
        },
        answer: {},
      },
      nl: {
        question: {
          title: "Practicumverslag",
          description:
            "Upload je afgeronde practicumverslag van het titratie-experiment als pdf-bestand.",
        },
      },
      de: {
        question: {
          title: "Laborbericht",
          description:
            "Lade deinen fertigen Laborbericht zum Titrationsexperiment als PDF-Datei hoch.",
        },
      },
      es: {
        question: {
          title: "Informe de laboratorio",
          description:
            "Sube tu informe de laboratorio terminado del experimento de titulación en formato PDF.",
        },
      },
    },
  },
  readme: {
    en: "./upload-file/README.md",
    nl: "./upload-file/README.nl.md",
    de: "./upload-file/README.de.md",
    es: "./upload-file/README.es.md",
  },
  previewImage: {
    en: "./upload-file/preview.png",
    nl: "./upload-file/preview.nl.png",
  },
});
