"use client";

import {
  Check as CheckIcon,
  Envelope as MailIcon,
  Plus as PlusIcon,
} from "@phosphor-icons/react/ssr";
import type * as React from "react";
import { useEffect, useRef, useState } from "react";
import { Button } from "../../action/button";
import { settled } from "../../client/settled";
import { cn } from "../../cn";
import { faceClasses, MorphCell, MorphTray, trayKey } from "../../motion/morph-tray";
import { RollingText } from "../../motion/rolling-text";
import { useMeasuredWidth } from "../../motion/use-measured-width";
import { InviteAvatars, type InvitePerson } from "./invite-avatars";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type InviteFieldProps = Omit<React.ComponentProps<"div">, "onSubmit"> & {
  people?: InvitePerson[];
  onInvite?: (email: string) => void | Promise<void>;
  label?: string;
  placeholder?: string;
  maxAvatars?: number;
  disabled?: boolean;
};

function nudge(element: HTMLElement | null) {
  if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  element.animate(
    [
      { translate: "0" },
      { translate: "-4px" },
      { translate: "4px" },
      { translate: "-2px" },
      { translate: "0" },
    ],
    { duration: 280, easing: "cubic-bezier(0.23, 1, 0.32, 1)" }
  );
}

function InviteField({
  people = [],
  onInvite,
  label = "Invite",
  placeholder = "Invite by email",
  maxAvatars = 4,
  disabled = false,
  className,
  ...props
}: InviteFieldProps) {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const [sending, setSending] = useState(false);
  const [labelRef, closedWidth] = useMeasuredWidth<HTMLSpanElement>();
  const input = useRef<HTMLInputElement>(null);
  const field = useRef<HTMLDivElement>(null);
  const valid = emailPattern.test(email.trim());

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!sent) return;
    const timer = setTimeout(() => {
      setSent(false);
      setOpen(false);
      setEmail("");
    }, 1200);
    return () => clearTimeout(timer);
  }, [sent]);

  const send = async () => {
    if (sending || sent) return;
    if (!valid) {
      setInvalid(true);
      nudge(field.current);
      return;
    }
    setSending(true);
    const delivered = await settled(() => onInvite?.(email.trim()));
    setSending(false);
    if (delivered) setSent(true);
    else {
      setInvalid(true);
      nudge(field.current);
    }
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") setOpen(false);
    if (event.key === "Enter") send();
  };

  return (
    <MorphTray data-state={open ? "open" : "closed"} className={className} {...props}>
      {people.length > 0 ? <InviteAvatars people={people} open={open} max={maxAvatars} /> : null}
      <MorphCell shown spaced={people.length > 0} width={open ? "16rem" : closedWidth}>
        <span className="grid w-full">
          <Button
            variant="ghost"
            disabled={disabled}
            aria-expanded={open}
            tabIndex={open ? -1 : undefined}
            onClick={() => setOpen(true)}
            className={cn(trayKey, "w-fit px-0", faceClasses(!open))}
          >
            <span ref={labelRef} className="inline-flex items-center gap-2 px-4">
              <PlusIcon weight="bold" aria-hidden />
              {label}
            </span>
          </Button>
          <div
            ref={field}
            inert={!open}
            className={cn("flex h-control w-64 items-center gap-2 pr-1 pl-3.5", faceClasses(open))}
          >
            <MailIcon weight="bold" aria-hidden className="size-4 shrink-0 text-muted-foreground" />
            <input
              ref={input}
              type="email"
              value={email}
              placeholder={placeholder}
              aria-label={placeholder}
              aria-invalid={invalid || undefined}
              onChange={(event) => {
                setEmail(event.target.value);
                setInvalid(false);
              }}
              onKeyDown={onKeyDown}
              onBlur={() => {
                if (!email) setOpen(false);
              }}
              className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground aria-invalid:text-destructive"
            />
            <Button
              size="sm"
              disabled={!valid && !sending && !sent}
              aria-disabled={sending || sent || undefined}
              onClick={send}
              className="shrink-0 gap-1.5"
            >
              {sent ? <CheckIcon weight="bold" aria-hidden /> : null}
              <RollingText text={sent ? "Sent" : "Send"} direction={1} />
            </Button>
          </div>
        </span>
      </MorphCell>
    </MorphTray>
  );
}

export { InviteField, type InviteFieldProps, type InvitePerson };
