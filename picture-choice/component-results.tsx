import { FrontendResultsComponent } from "@examplary/ui";

import { findOption, readOptions } from "./options";

const ResultsComponent: FrontendResultsComponent = ({ question, answer }) => {
  if (!answer.value) return null;

  const option = findOption(readOptions(question.settings), answer.value);
  const url = option?.url ?? (answer.value as string);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3">
      <img
        src={url}
        alt={url}
        className="max-w-sm max-h-30 object-contain rounded-lg border border-border group-hover:border-blue-300 transition"
      />
    </div>
  );
};

export default ResultsComponent;
