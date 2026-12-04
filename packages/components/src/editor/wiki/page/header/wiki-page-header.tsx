"use client";

import { TextAlignLeft as DescriptionIcon, Image as ImageIcon } from "@phosphor-icons/react/ssr";
import * as React from "react";
import { cn } from "../../../../cn";
import { PlainEditable } from "./plain-editable";
import { WikiIconPicker } from "./wiki-icon-picker";

type WikiPageHeaderProps = Omit<React.ComponentProps<"header">, "title"> & {
  title: string;
  description?: string;
  icon?: string;
  icons?: string[];
  readOnly?: boolean;
  hasCover?: boolean;
  onTitleChange?: (title: string) => void;
  onDescriptionChange?: (description: string) => void;
  onIconChange?: (icon: string) => void;
  onAddCover?: () => void;
  onSubmit?: () => void;
};

const addButton = cn(
  "inline-flex items-center gap-1.5 rounded-sm px-1.5 py-1 text-[0.86em] text-faint transition-[color,background-color,scale] duration-150 ease-locus-out active:scale-[0.97] motion-reduce:active:scale-100 locus-focus-ring [&_svg]:size-3.5",
  `[@media(hover:hover)_and_(pointer:fine)]:hover:bg-accent [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground`
);

const placeholder =
  "empty:before:pointer-events-none empty:before:text-faint empty:before:content-[attr(data-placeholder)]";

function WikiPageHeader({
  title,
  description = "",
  icon,
  icons,
  readOnly,
  hasCover,
  onTitleChange,
  onDescriptionChange,
  onIconChange,
  onAddCover,
  onSubmit,
  className,
  children,
  ...props
}: WikiPageHeaderProps) {
  const descriptionRef = React.useRef<HTMLElement>(null);
  const [addingDescription, setAddingDescription] = React.useState(false);
  const showDescription = !!description || addingDescription;
  const canAddCover = !readOnly && !hasCover && !!onAddCover;
  const canAddDescription = !readOnly && !showDescription && !!onDescriptionChange;

  React.useEffect(() => {
    if (addingDescription) descriptionRef.current?.focus();
  }, [addingDescription]);

  return (
    <header
      data-slot="wiki-page-header"
      className={cn("group/header flex flex-col", className)}
      {...props}
    >
      {canAddCover || canAddDescription ? (
        <div
          className={cn(
            "-ml-1.5 mb-1 flex gap-0.5 opacity-0 transition-opacity duration-150 ease-locus-out focus-within:opacity-100 pointer-coarse:opacity-100",
            `[@media(hover:hover)_and_(pointer:fine)]:group-hover/header:opacity-100`
          )}
        >
          {canAddCover ? (
            <button type="button" className={addButton} onClick={onAddCover}>
              <ImageIcon weight="bold" aria-hidden />
              Add cover
            </button>
          ) : null}
          {canAddDescription ? (
            <button type="button" className={addButton} onClick={() => setAddingDescription(true)}>
              <DescriptionIcon weight="bold" aria-hidden />
              Add description
            </button>
          ) : null}
        </div>
      ) : null}
      <div className="flex items-start gap-[0.4em]">
        {icon || (!readOnly && onIconChange) ? (
          <WikiIconPicker
            icon={icon}
            icons={icons}
            readOnly={readOnly}
            onIconChange={onIconChange}
            className="-ml-[0.2em]"
          />
        ) : null}
        <PlainEditable
          as="h1"
          value={title}
          label="Page title"
          placeholder="Untitled"
          readOnly={readOnly || !onTitleChange}
          onValueChange={onTitleChange}
          onSubmit={onSubmit}
          className={cn(
            "min-w-0 flex-1 py-[0.1em] font-heading text-[2.35em] leading-[1.15] font-semibold tracking-[-0.025em] wrap-break-word outline-none",
            placeholder
          )}
        />
      </div>
      {showDescription ? (
        <PlainEditable
          editableRef={descriptionRef}
          value={description}
          label="Page description"
          placeholder="Add a one-line description"
          readOnly={readOnly || !onDescriptionChange}
          onValueChange={onDescriptionChange}
          onSubmit={onSubmit}
          onBlur={() => setAddingDescription(false)}
          className={cn(
            "mt-[0.35em] text-[1.06em] text-muted-foreground outline-none",
            placeholder
          )}
        />
      ) : null}
      {children}
    </header>
  );
}

export { WikiPageHeader, type WikiPageHeaderProps };
