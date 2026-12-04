"use client";

import { Smiley as SmileyIcon } from "@phosphor-icons/react/ssr";
import * as React from "react";
import { Button } from "../../../../action/button";
import { cn } from "../../../../cn";
import { Popover, PopoverContent, PopoverTrigger } from "../../../../overlay/popover";

const wikiIcons =
  "📄 📘 📗 📕 📒 📝 📌 📎 🧭 🗺️ 🚀 🎯 💡 🔥 ✅ ⚠️ 🧪 🛠️ 🧰 🎨 🖼️ 💬 📣 🤝 👋 🌱 🏔️ 🏠 💰 📈 📊 🗂️ 🗓️ ⏱️ 🔒 🌐 ⭐".split(
    " "
  );

type WikiIconPickerProps = {
  icon?: string;
  icons?: string[];
  readOnly?: boolean;
  onIconChange?: (icon: string) => void;
  className?: string;
};

function WikiIconPicker({
  icon,
  icons = wikiIcons,
  readOnly,
  onIconChange,
  className,
}: WikiIconPickerProps) {
  const [open, setOpen] = React.useState(false);
  const pick = (next: string) => {
    onIconChange?.(next);
    setOpen(false);
  };
  const disabled = readOnly || !onIconChange;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild disabled={disabled}>
        <button
          type="button"
          aria-label="Change page icon"
          disabled={disabled}
          className={cn(
            "grid size-[1.6em] shrink-0 place-items-center rounded-md text-[1.75em] leading-none transition-[background-color,scale] duration-150 ease-locus-out active:not-disabled:scale-[0.97] motion-reduce:active:scale-100 locus-focus-ring",
            `[@media(hover:hover)_and_(pointer:fine)]:enabled:hover:bg-accent`,
            !icon && "text-[1.2em] text-faint",
            className
          )}
        >
          {icon || <SmileyIcon weight="bold" aria-hidden className="size-5" />}
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-80 p-2">
        <div className="mb-1 flex items-center justify-between px-1">
          <span className="locus-eyebrow">Icon</span>
          <Button
            size="xs"
            variant="ghost"
            onClick={() => pick(icons[Math.floor(Math.random() * icons.length)] ?? "📄")}
          >
            Random
          </Button>
        </div>
        <div className="grid grid-cols-8 gap-0.5">
          {icons.map((option) => (
            <button
              key={option}
              type="button"
              aria-label={`Use ${option}`}
              aria-pressed={option === icon}
              onClick={() => pick(option)}
              className={cn(
                "grid aspect-square place-items-center rounded-sm text-xl transition-[background-color,scale] duration-150 ease-locus-out active:scale-[0.97] motion-reduce:active:scale-100 aria-pressed:bg-accent locus-focus-ring",
                `[@media(hover:hover)_and_(pointer:fine)]:hover:bg-accent`
              )}
            >
              {option}
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}

export { WikiIconPicker, wikiIcons };
