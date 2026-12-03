import { Button } from "@locusgraph/components";
import { Copy as CopyIcon } from "@phosphor-icons/react/ssr";
import { type ComponentProps, useState } from "react";
import { DoneCheck, DoneSwap } from "./done-swap";
import { useFlash } from "./use-flash";

type CopyButtonProps = Omit<ComponentProps<typeof Button>, "onClick" | "children"> & {
  text: string | (() => string);
  label?: string;
  doneLabel?: string;
  labelClassName?: string;
};

async function writeClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export function CopyButton({
  text,
  label,
  doneLabel = "Copied",
  labelClassName,
  variant = "ghost",
  size,
  className,
  ...props
}: CopyButtonProps) {
  const [done, flash] = useFlash();
  const [failed, setFailed] = useState(false);
  const iconOnly = !label;
  const copied = done && !failed;
  const copy = async () => {
    const ok = await writeClipboard(typeof text === "function" ? text() : text);
    setFailed(!ok);
    flash();
  };
  const announcement = failed ? "Couldn't copy" : doneLabel;
  return (
    <Button
      {...props}
      variant={variant}
      size={size ?? (iconOnly ? "icon-sm" : "sm")}
      className={["done-host", className].filter(Boolean).join(" ")}
      data-done={copied || undefined}
      data-failed={(done && failed) || undefined}
      data-bubble={iconOnly ? announcement : undefined}
      onClick={copy}
    >
      <DoneSwap
        done={copied}
        idle={
          <>
            <CopyIcon weight="bold" aria-hidden />
            {label ? <span className={labelClassName}>{label}</span> : null}
          </>
        }
        doneContent={
          <>
            <DoneCheck />
            {label ? <span className={labelClassName}>{doneLabel}</span> : null}
          </>
        }
      />
      <span className="sr-only" role="status">
        {done ? announcement : ""}
      </span>
    </Button>
  );
}
