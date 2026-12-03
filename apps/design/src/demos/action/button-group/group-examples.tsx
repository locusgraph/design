import {
  Button,
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Input,
} from "@locusgraph/components";
import {
  CaretDown as ChevronDownIcon,
  CaretLeft as ChevronLeftIcon,
  CaretRight as ChevronRightIcon,
  DownloadSimple as DownloadIcon,
  Minus as MinusIcon,
  Plus as PlusIcon,
} from "@phosphor-icons/react/ssr";
import { useCallback, useState } from "react";
import { CopyButton } from "../../../shell/feedback/copy-button";
import { DoneCheck, DoneSwap } from "../../../shell/feedback/done-swap";
import { useFlash } from "../../../shell/feedback/use-flash";
import { CountRoll } from "./count-roll";
import { RotateKeyButton } from "./rotate-key-button";

export function PeriodGroup({ orientation }: { orientation: "horizontal" | "vertical" }) {
  const [period, setPeriod] = useState("Monthly");
  return (
    <ButtonGroup orientation={orientation} aria-label="Billing period">
      {["Monthly", "Quarterly", "Yearly"].map((option) => (
        <Button
          key={option}
          variant="outline"
          aria-pressed={period === option}
          onClick={() => setPeriod(option)}
        >
          {option}
        </Button>
      ))}
    </ButtonGroup>
  );
}

export function SplitButtonExample() {
  return (
    <ButtonGroup>
      <Button>Upgrade plan</Button>
      <ButtonGroupSeparator />
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button size="icon" aria-label="More plans">
            <ChevronDownIcon weight="bold" aria-hidden data-icon-motion="disclose" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem>Team, $49/mo</DropdownMenuItem>
          <DropdownMenuItem>Business, $199/mo</DropdownMenuItem>
          <DropdownMenuItem>Talk to sales</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  );
}

export function SeatStepperExample() {
  const [seats, setSeats] = useState(12);
  return (
    <ButtonGroup aria-label="Seats">
      <Button
        variant="outline"
        size="icon"
        aria-label="Remove seat"
        disabled={seats <= 1}
        onClick={() => setSeats((count) => count - 1)}
      >
        <MinusIcon weight="bold" aria-hidden />
      </Button>
      <ButtonGroupText aria-live="polite" className="min-w-28 justify-center">
        <CountRoll value={seats}>{seats}</CountRoll> seats
      </ButtonGroupText>
      <Button
        variant="outline"
        size="icon"
        aria-label="Add seat"
        disabled={seats >= 50}
        onClick={() => setSeats((count) => count + 1)}
      >
        <PlusIcon weight="bold" aria-hidden />
      </Button>
    </ButtonGroup>
  );
}

function newKey() {
  return `lg_live_${Math.random().toString(16).slice(2, 10)}`;
}

export function WithInputExample() {
  const [key, setKey] = useState("lg_live_4f9a2c81");
  const rotate = useCallback(() => setKey(newKey()), []);
  return (
    <ButtonGroup className="w-80">
      <Input readOnly value={key} aria-label="API key" className="font-mono" />
      <CopyButton text={key} variant="outline" size="icon" aria-label="Copy key" />
      <RotateKeyButton onRotated={rotate} />
    </ButtonGroup>
  );
}

export function NestedExample() {
  const [exported, flash] = useFlash();
  return (
    <ButtonGroup>
      <ButtonGroup>
        <Button variant="outline">Invoices</Button>
        <Button variant="outline">Usage</Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="outline" className="done-host" onClick={flash}>
          <DoneSwap
            done={exported}
            idle={
              <>
                <DownloadIcon weight="bold" aria-hidden data-icon-motion="lean-down" />
                <span>Export</span>
              </>
            }
            doneContent={
              <>
                <DoneCheck />
                <span>Exported</span>
              </>
            }
          />
          <span className="sr-only" role="status">
            {exported ? "Export started" : ""}
          </span>
        </Button>
      </ButtonGroup>
    </ButtonGroup>
  );
}

export function PagerExample() {
  const [page, setPage] = useState(2);
  return (
    <ButtonGroup aria-label="Invoices pages">
      <Button
        variant="outline"
        size="icon"
        aria-label="Previous page"
        disabled={page <= 1}
        onClick={() => setPage((current) => current - 1)}
      >
        <ChevronLeftIcon weight="bold" aria-hidden data-icon-motion="lean-left" />
      </Button>
      <ButtonGroupText aria-live="polite" className="min-w-32 justify-center">
        Page <CountRoll value={page}>{page}</CountRoll> of 8
      </ButtonGroupText>
      <Button
        variant="outline"
        size="icon"
        aria-label="Next page"
        disabled={page >= 8}
        onClick={() => setPage((current) => current + 1)}
      >
        <ChevronRightIcon weight="bold" aria-hidden data-icon-motion="lean-right" />
      </Button>
    </ButtonGroup>
  );
}
