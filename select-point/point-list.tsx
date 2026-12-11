import { useRef } from "react";

import { Button } from "@examplary/ui";
import { XIcon } from "lucide-react";

import { type Point, toPercent } from "./shared";

export const PointList = ({
  points,
  width,
  height,
  onRemove,
  t,
}: {
  points: Point[];
  width: number;
  height: number;
  onRemove: (index: number) => void;
  t: (key: string, options?: any) => string;
}) => {
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  // Buttons are keyed by position, so only the last one goes away on removal
  const remove = (index: number) => {
    if (index > 0 && index === points.length - 1)
      buttons.current[index - 1]?.focus();
    onRemove(index);
  };

  return (
    <ul aria-label={t("your-points")} className="space-y-1 text-sm">
      {points.map((point, index) => {
        const number = index + 1;
        return (
          <li key={index} className="flex items-center gap-1">
            {t("point-position", {
              number,
              ...toPercent(point, width, height),
            })}
            <Button
              variant="secondary"
              size="icon-sm"
              className="size-7"
              aria-label={t("remove-point", { number })}
              ref={(button) => {
                buttons.current[index] = button;
              }}
              onClick={() => remove(index)}
            >
              <XIcon />
            </Button>
          </li>
        );
      })}
    </ul>
  );
};
