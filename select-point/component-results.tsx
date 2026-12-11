import { FrontendResultsComponent } from "@examplary/ui";

import { PointImage } from "./point-image";
import { parseAreas, parsePoints } from "./shared";

const ResultsComponent: FrontendResultsComponent = ({
  question,
  answer,
  t,
}) => {
  if (!answer.value) return null;

  return (
    <PointImage
      settings={question.settings}
      points={parsePoints(answer.value)}
      areas={parseAreas(question.settings.areas)}
      alt={question.settings.imageDescription || t("image")}
    />
  );
};

export default ResultsComponent;
