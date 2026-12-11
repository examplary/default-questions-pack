import { FrontendAssessmentComponent } from "@examplary/ui";

import { PointImage } from "./point-image";
import { formatPoints, parseAreas, parsePoints, Point } from "./shared";

const AssessmentComponent: FrontendAssessmentComponent = ({
  question,
  answer,
  saveAnswer,
  reviewMode,
  t,
}) => {
  const points = parsePoints(answer?.value);
  const maxChoices = question.settings.maxChoices ?? 1;

  const save = (value: Point[]) =>
    saveAnswer({ value: formatPoints(value), completed: value.length > 0 });

  return (
    <PointImage
      settings={question.settings}
      points={points}
      areas={reviewMode ? parseAreas(question.settings.areas) : []}
      alt={question.settings.imageDescription || t("image")}
      instructions={t("place-point-instructions")}
      t={t}
      // With the maximum reached, a new point replaces the earliest one
      onClick={(point) =>
        save([...points, point].slice(maxChoices > 0 ? -maxChoices : 0))
      }
      onPointRemove={(index) => save(points.filter((_, i) => i !== index))}
    />
  );
};

export default AssessmentComponent;
