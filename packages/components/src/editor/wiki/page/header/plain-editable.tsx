"use client";

import * as React from "react";

type PlainEditableProps = Omit<
  React.ComponentProps<"div">,
  "onChange" | "children" | "contentEditable"
> & {
  as?: "h1" | "p";
  value: string;
  label: string;
  placeholder: string;
  readOnly?: boolean;
  onValueChange?: (value: string) => void;
  onSubmit?: () => void;
  editableRef?: React.Ref<HTMLElement>;
};

const formattingKeys = new Set(["b", "i", "u"]);

function singleLine(text: string) {
  return text.replace(/\s*\n\s*/g, " ");
}

function PlainEditable({
  as: Tag = "p",
  value,
  label,
  placeholder,
  readOnly,
  onValueChange,
  onSubmit,
  editableRef,
  ...props
}: PlainEditableProps) {
  const element = React.useRef<HTMLElement>(null);

  React.useImperativeHandle(editableRef, () => element.current as HTMLElement);

  React.useLayoutEffect(() => {
    const node = element.current;
    if (node && node.textContent !== value && document.activeElement !== node) {
      node.textContent = value;
    }
  }, [value]);

  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        element.current = node;
      }}
      role="textbox"
      aria-label={label}
      data-placeholder={placeholder}
      contentEditable={!readOnly}
      suppressContentEditableWarning
      spellCheck
      onInput={(event) => onValueChange?.(singleLine(event.currentTarget.textContent ?? ""))}
      onPaste={(event) => {
        event.preventDefault();
        document.execCommand(
          "insertText",
          false,
          singleLine(event.clipboardData.getData("text/plain"))
        );
      }}
      onKeyDown={(event) => {
        const modified = event.metaKey || event.ctrlKey;
        if (modified && formattingKeys.has(event.key.toLowerCase())) {
          event.preventDefault();
          return;
        }
        if (event.key === "Enter" || (event.key === "ArrowDown" && !event.shiftKey)) {
          event.preventDefault();
          onSubmit?.();
        }
      }}
      {...props}
    />
  );
}

export { PlainEditable };
