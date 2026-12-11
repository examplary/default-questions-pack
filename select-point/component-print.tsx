import { FrontendPrintComponent } from "@examplary/ui";

import { PointImage } from "./point-image";

const PrintComponent: FrontendPrintComponent = ({ question, t }) => (
  <div className="mt-2">
    <PointImage
      settings={question.settings}
      alt={question.settings.imageDescription || t("image")}
    />
  </div>
);

export default PrintComponent;
