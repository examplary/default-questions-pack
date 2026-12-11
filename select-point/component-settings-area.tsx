import { useState } from "react";

import { Button, FrontendQuestionSettingsAreaComponent } from "@examplary/ui";
import { Loader2Icon, UploadIcon } from "lucide-react";

import { ImageDescriptionButton } from "./image-description-button";
import { PointImage } from "./point-image";
import { parseAreas } from "./shared";

const SettingsAreaComponent: FrontendQuestionSettingsAreaComponent = ({
  settings,
  setSetting,
  setMultipleSettings,
  api,
  t,
}) => {
  const [uploading, setUploading] = useState(false);
  const areas = parseAreas(settings.areas);

  const uploadImage = async () => {
    setUploading(true);
    try {
      const file = await api.uploadFile("image/*");
      if (!file) return;

      setMultipleSettings({
        image: file.url,
        width: undefined,
        height: undefined,
        areas: [],
        imageDescription: undefined,
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-3">
      <label className="block font-semibold font-heading">{t("image")}</label>
      {settings.image && (
        <>
          <div className="text-sm text-zinc-500">{t("help")}</div>
          <PointImage
            settings={settings}
            areas={areas}
            alt={settings.imageDescription || t("image")}
            onClick={({ x, y }, width) =>
              setSetting("areas", [
                ...areas,
                { shape: "circle", coords: [x, y, Math.round(width / 30)] },
              ])
            }
            onAreaClick={(index) =>
              setSetting(
                "areas",
                areas.filter((_, i) => i !== index),
              )
            }
          >
            <ImageDescriptionButton
              value={settings.imageDescription}
              onChange={(value) => setSetting("imageDescription", value)}
              t={t}
            />
          </PointImage>
        </>
      )}
      <div>
        <Button variant="secondary" onClick={uploadImage} disabled={uploading}>
          {uploading ? (
            <Loader2Icon className="animate-spin" />
          ) : (
            <UploadIcon />
          )}
          {t(settings.image ? "change-image" : "upload-image")}
        </Button>
      </div>
    </div>
  );
};

export default SettingsAreaComponent;
