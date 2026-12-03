import { flushSync } from "react-dom";
import { loadDemoEntry } from "../../registry/load-demos";
import { navigate } from "../../url-state";

export type PageDirection = "back" | "forward" | "none";

const pageReadyWaitMs = 400;

let latestRequest = 0;
let running: ViewTransition | undefined;

function ignoreAbort() {}

function waitForPage(path: string) {
  const pending = loadDemoEntry(path.split("?")[0] ?? path);
  if (!pending) return Promise.resolve();
  const giveUp = new Promise<void>((resolve) => setTimeout(resolve, pageReadyWaitMs));
  return Promise.race([pending.then(ignoreAbort, ignoreAbort), giveUp]);
}

function canAnimate(fromKeyboard: boolean) {
  return (
    typeof document.startViewTransition === "function" &&
    !fromKeyboard &&
    document.documentElement.dataset.themeSwitching === undefined &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export async function navigateWithTransition(
  path: string,
  direction: PageDirection,
  fromKeyboard: boolean
) {
  const request = ++latestRequest;
  if (!canAnimate(fromKeyboard)) {
    running?.skipTransition();
    navigate(path);
    return;
  }
  await waitForPage(path);
  if (request !== latestRequest) return;
  running?.skipTransition();
  const root = document.documentElement;
  root.dataset.pageSwitching = direction;
  const transition = document.startViewTransition(() => flushSync(() => navigate(path)));
  running = transition;
  transition.updateCallbackDone.catch(ignoreAbort);
  transition.ready.catch(ignoreAbort);
  transition.finished.catch(ignoreAbort).finally(() => {
    if (running !== transition) return;
    running = undefined;
    delete root.dataset.pageSwitching;
  });
}
