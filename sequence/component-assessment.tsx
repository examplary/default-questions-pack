import { useEffect, useMemo, useRef, useState } from "react";

import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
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
import { ChevronDownIcon, ChevronUpIcon, GripVerticalIcon } from "lucide-react";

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
    target: string;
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
    const target =
      row?.querySelector<HTMLElement>(
        `[data-focus="${focusAfterMove.target}"]:not(:disabled)`,
      ) ?? row?.querySelector<HTMLElement>('[data-focus="handle"]');
    target?.focus();
  }, [focusAfterMove]);

  const move = (from: number, to: number, target = "handle") => {
    saveOrder(arrayMove(options, from, to));
    setFocusAfterMove({ index: to, target });
  };

  const sensors = useSensors(
    useSensor(PointerSensor),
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
        <div ref={listRef}>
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

const iconButton =
  "p-2 rounded-full text-zinc-400 hover:text-zinc-700 outline-none focus-visible:ring-2 focus-visible:ring-zinc-800 disabled:opacity-30 disabled:pointer-events-none";

const SortableItem = ({ index, value, isLast, onMove, t }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
  } = useSortable({ id: index.toString() });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };
  const label = { position: index + 1 };

  return (
    <div
      ref={setNodeRef}
      className="mb-2 flex items-center px-1 rounded-4xl border border-border bg-white"
      style={style}
      data-type="option"
    >
      <button
        type="button"
        ref={setActivatorNodeRef}
        className={`${iconButton} touch-none cursor-grab`}
        aria-label={t("drag-handle", label)}
        data-focus="handle"
        {...attributes}
        {...listeners}
      >
        <GripVerticalIcon className="size-4" />
      </button>
      <div className="min-w-5 text-sm font-medium font-heading text-zinc-500 text-right">
        {index + 1}.{" "}
      </div>
      <div className="flex-1 p-2 text-sm">
        <RichTextDisplay>{value}</RichTextDisplay>
      </div>
      <button
        type="button"
        className={iconButton}
        aria-label={t("move-up", label)}
        data-focus="up"
        disabled={index === 0}
        onClick={() => onMove(-1, "up")}
      >
        <ChevronUpIcon className="size-4" />
      </button>
      <button
        type="button"
        className={iconButton}
        aria-label={t("move-down", label)}
        data-focus="down"
        disabled={isLast}
        onClick={() => onMove(1, "down")}
      >
        <ChevronDownIcon className="size-4" />
      </button>
    </div>
  );
};

export default AssessmentComponent;
