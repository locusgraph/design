import { flushSync } from "react-dom";
import { setParam, type Theme, themes } from "../../url-state";
import { applyDocumentTheme, motionForTheme } from "./document-theme";

const dissolveMs = 720;
const recedeMs = 560;
const calmFadeMs = 420;
const reducedFadeMs = 150;
const strongEaseOut = "cubic-bezier(0.23, 1, 0.32, 1)";

let requested: Theme | undefined;
let running: ViewTransition | undefined;

function ignoreAbort() {}

export function nextTheme(theme: Theme): Theme {
  return themes[(themes.indexOf(theme) + 1) % themes.length] as Theme;
}

function commit(theme: Theme) {
  applyDocumentTheme(theme);
  flushSync(() => setParam("theme", theme === "dark" ? null : theme));
}

function freezeElementTransitions(mode: string) {
  document.documentElement.dataset.themeSwitching = mode;
}

function releaseElementTransitions() {
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      if (!running) delete document.documentElement.dataset.themeSwitching;
    })
  );
}

function switchInstantly(theme: Theme) {
  freezeElementTransitions("");
  commit(theme);
  releaseElementTransitions();
}

function animateSnapshots(transition: ViewTransition, fadeOnly: boolean, fadeMs: number) {
  const root = document.documentElement;
  transition.ready
    .then(() => {
      if (fadeOnly) {
        root.animate(
          { opacity: [0, 1] },
          { duration: fadeMs, easing: "ease", pseudoElement: "::view-transition-new(root)" }
        );
        return;
      }
      root.animate(
        { filter: ["blur(0px)", "blur(8px)"], transform: ["scale(1)", "scale(0.985)"] },
        {
          duration: recedeMs,
          easing: strongEaseOut,
          fill: "forwards",
          pseudoElement: "::view-transition-old(root)",
        }
      );
      root.animate(
        {
          opacity: [0, 1],
          filter: ["blur(8px)", "blur(0px)"],
          transform: ["scale(1.015)", "scale(1)"],
        },
        {
          duration: dissolveMs,
          easing: strongEaseOut,
          pseudoElement: "::view-transition-new(root)",
        }
      );
    })
    .catch(ignoreAbort);
}

export function switchTheme(current: Theme, next: Theme, fromKeyboard: boolean) {
  requested = next;
  if (running) {
    running.skipTransition();
    switchInstantly(next);
    return;
  }
  if (!document.startViewTransition || fromKeyboard) {
    switchInstantly(next);
    return;
  }
  const calm = motionForTheme(current) === "calm" || motionForTheme(next) === "calm";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  freezeElementTransitions(calm || reduce ? "fade" : "dissolve");
  const transition = document.startViewTransition(() => commit(requested ?? next));
  running = transition;
  transition.updateCallbackDone.catch(ignoreAbort);
  animateSnapshots(transition, calm || reduce, calm ? calmFadeMs : reducedFadeMs);
  const finish = () => {
    if (running !== transition) return;
    running = undefined;
    delete document.documentElement.dataset.themeSwitching;
  };
  transition.finished.then(finish, finish);
}
