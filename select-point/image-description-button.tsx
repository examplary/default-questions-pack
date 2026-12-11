import { useId } from "react";

import {
  Button,
  Label,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Textarea,
} from "@examplary/ui";
import { PencilIcon } from "lucide-react";

// Hidden until the image is hovered, or the button gets keyboard focus
export const ImageDescriptionButton = ({
  value,
  onChange,
  t,
}: {
  value?: string;
  onChange: (value: string) => void;
  t: (key: string) => string;
}) => {
  const id = useId();

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="white"
          size="sm"
          className="absolute right-2 bottom-2 h-7 px-2 text-xs opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 data-[state=open]:opacity-100"
        >
          <PencilIcon />
          {t(value ? "edit-description" : "add-description")}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end">
        <Label htmlFor={id}>{t("image-description")}</Label>
        <Textarea
          id={id}
          value={value ?? ""}
          onChange={(event) => onChange(event.target.value)}
        />
        <p className="mt-2 text-xs text-zinc-500">
          {t("image-description-help")}
        </p>
      </PopoverContent>
    </Popover>
  );
};
