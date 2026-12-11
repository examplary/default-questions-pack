export type Point = { x: number; y: number };
export type Area = { shape: "circle" | "rect"; coords: number[] };

// Answers store each point as an "x,y" string
export const parsePoints = (value: unknown): Point[] =>
  ((value as string[]) || []).map((point) => {
    const [x, y] = point.split(",").map(Number);
    return { x, y };
  });

const parseJson = (value: string) => {
  try {
    return JSON.parse(value);
  } catch {
    return undefined;
  }
};

// Generated questions used to store the areas as a JSON string
export const parseAreas = (value: unknown): Area[] => {
  const areas = typeof value === "string" ? parseJson(value) : value;
  if (!Array.isArray(areas)) return [];

  return areas.filter((area) => Array.isArray(area?.coords));
};

export const formatPoints = (points: Point[]) =>
  points.map(({ x, y }) => `${x},${y}`);

export const toPercent = ({ x, y }: Point, width: number, height: number) => ({
  x: Math.round((x / width) * 100),
  y: Math.round((y / height) * 100),
});
