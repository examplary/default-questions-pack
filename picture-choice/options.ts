export type PictureOption = { id: string; url: string };

/**
 * Options are `{ id, url }` objects. The player gets them as image URLs with
 * their IDs in `optionIds`, and older questions are image URLs without IDs.
 */
export const readOptions = (settings: Record<string, any>): PictureOption[] =>
  (settings.options || [])
    .filter(Boolean)
    .map((option: string | PictureOption, index: number) =>
      typeof option === "string"
        ? { id: settings.optionIds?.[index] ?? option, url: option }
        : option,
    );

/** An answer holds an option ID, or the image URL. */
export const findOption = (options: PictureOption[], value: unknown) =>
  options.find((option) => option.id === value || option.url === value);
