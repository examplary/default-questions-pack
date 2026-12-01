import { useEffect, useMemo, useRef, useState } from "react";

import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { FrontendAssessmentComponent, RichTextDisplay } from "@examplary/ui";
import { ChevronDownIcon, ChevronUpIcon, MenuIcon } from "lucide-react";

const AssessmentComponent: FrontendAssessmentComponent = ({
  question,
  answer,
  saveAnswer,
  reviewMode,
  t,
}) => {
  const shuffledOptions = useMemo(
    () =>
      [...(question.settings.options || [])].sort(() => 0.5 - Math.random()),
    [question.id],
  );
  const options = (answer?.value as string[]) || shuffledOptions;
  const total = options.length;

  const listRef = useRef<HTMLDivElement>(null);
  const [focusAfterMove, setFocusAfterMove] = useState<{
    index: number;
    target?: string;
  }>();

  const saveOrder = (order: string[]) =>
    saveAnswer({ value: order, completed: true });

  // No dependency list: the host may reset the answer after mounting us
  useEffect(() => {
    if (!answer?.value && !reviewMode) saveOrder(shuffledOptions);
  });

  useEffect(() => {
    if (!focusAfterMove) return;
    const row = listRef.current?.children[focusAfterMove.index];
    const button = row?.querySelector<HTMLElement>(
      `[data-focus="${focusAfterMove.target}"]`,
    );
    (button ?? (row as HTMLElement))?.focus();
  }, [focusAfterMove]);

  const move = (from: number, to: number, target?: string) => {
    saveOrder(arrayMove(options, from, to));
    setFocusAfterMove({ index: to, target });
  };

  const sensors = useSensors(
    useSensor(MouseSensor),
    // A short press keeps swiping free to scroll the page
    useSensor(TouchSensor, {
      activationConstraint: { delay: 200, tolerance: 5 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const position = (id: string | number) => ({
    position: Number(id) + 1,
    total,
  });

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={({ active, over }) => {
        if (over && active.id !== over.id) {
          move(Number(active.id), Number(over.id));
        }
      }}
      accessibility={{
        restoreFocus: false,
        screenReaderInstructions: { draggable: t("drag-instructions") },
        announcements: {
          onDragStart: ({ active }) => t("drag-start", position(active.id)),
          onDragOver: ({ over }) =>
            over ? t("drag-over", position(over.id)) : undefined,
          onDragEnd: ({ active, over }) =>
            over
              ? t("drag-end", position(over.id))
              : t("drag-cancel", position(active.id)),
          onDragCancel: ({ active }) => t("drag-cancel", position(active.id)),
        },
      }}
    >
      <SortableContext
        items={options.map((_, i) => i.toString())}
        strategy={verticalListSortingStrategy}
      >
        <div ref={listRef} role="list">
          {options.map((value, index) => (
            <SortableItem
              key={index}
              index={index}
              value={value}
              isLast={index === total - 1}
              onMove={(offset: number, target: string) =>
                move(index, index + offset, target)
              }
              t={t}
            />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
};

const moveButton =
  "sr-only focus-visible:not-sr-only p-2 rounded-full text-zinc-400 outline-none focus-visible:ring-2 focus-visible:ring-zinc-800";

const SortableItem = ({ index, value, isLast, onMove, t }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
  } = useSortable({
    id: index.toString(),
    animateLayoutChanges: () => false,
    // Unlike a button, a list item keeps its content and move buttons readable
    attributes: { role: "listitem" },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };
  const label = { position: index + 1 };

  return (
    <div
      // As the activator, the card ignores keys pressed on its move buttons
      ref={(node) => {
        setNodeRef(node);
        setActivatorNodeRef(node);
      }}
      className="mb-2 flex items-center px-1 rounded-4xl border border-border bg-white cursor-move select-none touch-manipulation outline-none focus-visible:ring-2 focus-visible:ring-zinc-800"
      style={style}
      data-type="option"
      {...attributes}
      {...listeners}
    >
      <div className="p-3 text-zinc-400">
        <MenuIcon className="size-3.5" />
      </div>
      <div className="min-w-5 text-sm font-medium font-heading text-zinc-500 text-right">
        {index + 1}.{" "}
      </div>
      <div className="flex-1 p-2 text-sm">
        <RichTextDisplay>{value}</RichTextDisplay>
      </div>
      {index > 0 && (
        <button
          type="button"
          className={moveButton}
          aria-label={t("move-up", label)}
          data-focus="up"
          onClick={() => onMove(-1, "up")}
        >
          <ChevronUpIcon className="size-4" />
        </button>
      )}
      {!isLast && (
        <button
          type="button"
          className={moveButton}
          aria-label={t("move-down", label)}
          data-focus="down"
          onClick={() => onMove(1, "down")}
        >
          <ChevronDownIcon className="size-4" />
        </button>
      )}
    </div>
  );
};

export default AssessmentComponent;
