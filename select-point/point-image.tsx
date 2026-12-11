import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from "react";

import { cn } from "@examplary/ui";

import { PointList } from "./point-list";
import { type Area, type Point, toPercent } from "./shared";

const arrowKeys: Record<string, Point> = {
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
};

const clamp = (value: number, max: number) =>
  Math.min(max, Math.max(0, Math.round(value)));

// Points and areas are in the image's coordinate space: `width` by `height`
// from the settings, or the image's own size when those are not set
export const PointImage = ({
  settings,
  points = [],
  areas = [],
  alt,
  instructions,
  t,
  onClick,
  onAreaClick,
  onPointRemove,
  children,
}: {
  settings: { image?: string; width?: number; height?: number };
  points?: Point[];
  areas?: Area[];
  alt: string;
  /** How to place a point by keyboard, read out when the image has focus */
  instructions?: string;
  t?: (key: string, options?: any) => string;
  onClick?: (point: Point, width: number) => void;
  onAreaClick?: (index: number) => void;
  onPointRemove?: (index: number) => void;
  children?: ReactNode;
}) => {
  const [naturalSize, setNaturalSize] = useState<Point>();
  const [cursor, setCursor] = useState<Point>();
  const [focused, setFocused] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const pointerDown = useRef(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const instructionsId = useId();

  const width = settings.width || naturalSize?.x;
  const height = settings.height || naturalSize?.y;
  if (!settings.image) return null;

  const interactive = !!onClick && !!t;
  const markerSize = (width ?? 0) / 60;

  const describe = (point: Point) =>
    t!("position", toPercent(point, width!, height!));

  const handleClick = (event: MouseEvent<SVGSVGElement>) => {
    if (!onClick || !width || !height) return;
    const rect = event.currentTarget.getBoundingClientRect();
    onClick(
      {
        x: Math.round(((event.clientX - rect.left) / rect.width) * width),
        y: Math.round(((event.clientY - rect.top) / rect.height) * height),
      },
      width,
    );
  };

  // The crosshair only shows for keyboard focus, so a mouse click doesn't
  // leave one behind in the middle of the image
  const handleFocus = () => {
    if (pointerDown.current || !width || !height) return;
    setFocused(true);
    setCursor((current) => current ?? { x: width / 2, y: height / 2 });
  };

  const handleKeyDown = (event: KeyboardEvent<SVGSVGElement>) => {
    if (!onClick || !width || !height) return;
    const current = cursor ?? { x: width / 2, y: height / 2 };

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      const point = { x: clamp(current.x, width), y: clamp(current.y, height) };
      onClick(point, width);
      setAnnouncement(t!("placed", toPercent(point, width, height)));
      return;
    }

    const direction = arrowKeys[event.key];
    if (!direction) return;
    event.preventDefault();

    const step = Math.max(1, width / 100) * (event.shiftKey ? 10 : 1);
    const next = {
      x: clamp(current.x + direction.x * step, width),
      y: clamp(current.y + direction.y * step, height),
    };
    setFocused(true);
    setCursor(next);
    setAnnouncement(describe(next));
  };

  return (
    <div className="space-y-3">
      <div className="group relative inline-block max-w-full">
        <img
          src={settings.image}
          className="block max-w-full h-auto"
          style={{ width: width }}
          onLoad={(event) =>
            setNaturalSize({
              x: event.currentTarget.naturalWidth,
              y: event.currentTarget.naturalHeight,
            })
          }
          // The focusable overlay carries the name when the image is clickable
          alt={interactive ? "" : alt}
        />
        {width && height && (
          <svg
            ref={svgRef}
            viewBox={`0 0 ${width} ${height}`}
            preserveAspectRatio="none"
            className={cn(
              "absolute inset-0 size-full outline-none",
              onClick && "cursor-crosshair",
              interactive &&
                "focus-visible:ring-2 focus-visible:ring-zinc-800 focus-visible:ring-offset-2",
            )}
            onClick={handleClick}
            {...(interactive
              ? {
                  role: "application",
                  tabIndex: 0,
                  "aria-label": alt,
                  "aria-describedby": instructionsId,
                  onKeyDown: handleKeyDown,
                  onPointerDown: () => (pointerDown.current = true),
                  onPointerUp: () => (pointerDown.current = false),
                  onFocus: handleFocus,
                  onBlur: () => setFocused(false),
                }
              : { "aria-hidden": true })}
          >
            {areas.map(({ shape, coords: [a, b, c, d] }, index) => (
              <g
                key={index}
                className={cn(
                  "fill-green-500/30 stroke-green-700",
                  onAreaClick && "cursor-pointer",
                )}
                strokeWidth={markerSize / 4}
                onClick={(event) => {
                  if (!onAreaClick) return;
                  event.stopPropagation();
                  onAreaClick(index);
                }}
              >
                {shape === "circle" ? (
                  <circle cx={a} cy={b} r={c} />
                ) : (
                  <rect x={a} y={b} width={c - a} height={d - b} />
                )}
              </g>
            ))}
            {points.map(({ x, y }, index) => (
              <circle
                key={index}
                cx={x}
                cy={y}
                r={markerSize}
                className={cn(
                  "fill-black stroke-white",
                  onPointRemove && "cursor-pointer",
                )}
                strokeWidth={markerSize / 3}
                onClick={(event) => {
                  if (!onPointRemove) return;
                  event.stopPropagation();
                  onPointRemove(index);
                }}
              />
            ))}
            {focused && cursor && (
              <g
                data-testid="crosshair"
                fill="none"
                strokeLinecap="round"
                className="pointer-events-none"
              >
                {["stroke-white", "stroke-black"].map((color, layer) => (
                  <g
                    key={color}
                    className={color}
                    strokeWidth={(markerSize / 4) * (layer ? 1 : 2.5)}
                  >
                    <circle cx={cursor.x} cy={cursor.y} r={markerSize * 1.5} />
                    <path
                      d={`M${cursor.x - markerSize * 3} ${cursor.y}h${markerSize * 6}M${cursor.x} ${cursor.y - markerSize * 3}v${markerSize * 6}`}
                    />
                  </g>
                ))}
              </g>
            )}
          </svg>
        )}
        {children}
      </div>
      {interactive && (
        <>
          <p id={instructionsId} className="sr-only">
            {instructions}
          </p>
          <div aria-live="polite" className="sr-only">
            {announcement}
          </div>
        </>
      )}
      {onPointRemove && t && width && height && points.length > 0 && (
        <PointList
          points={points}
          width={width}
          height={height}
          onRemove={(index) => {
            onPointRemove(index);
            // The list goes with its last point, so focus goes back to the image
            if (points.length === 1) svgRef.current?.focus();
          }}
          t={t}
        />
      )}
    </div>
  );
};
