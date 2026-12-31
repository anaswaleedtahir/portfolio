"use client";

import { useEffect } from "react";

/**
 * `wait` hides a text group, `play` runs an entrance once, and `done` shows the end of it at once.
 * An element without a state is a text group in plain view, or a figure that has not been drawn.
 */
type RevealState = "wait" | "play" | "done";

const stateOf = (element: HTMLElement) => element.dataset.revealState as RevealState | undefined;

function setState(element: HTMLElement, state: RevealState) {
  element.dataset.revealState = state;
}

const findAll = (selector: string) => [...document.querySelectorAll<HTMLElement>(selector)];
const findWaiting = () => findAll('[data-reveal-state="wait"]');

const seenIn = (entries: IntersectionObserverEntry[]) =>
  entries.filter(({ isIntersecting }) => isIntersecting).map(({ target }) => target as HTMLElement);

/** Shows a group that holds the focus, without its entrance. */
function showFocused(focused: Element | null) {
  const element = focused?.closest<HTMLElement>("[data-reveal]");
  if (element && stateOf(element) !== "play") setState(element, "done");
}

/** Groups that are waiting play with any later group, so a jump down leaves nothing hidden above. */
function playText(entries: IntersectionObserverEntry[]) {
  const seen = seenIn(entries);
  const waiting = findWaiting();
  const last = waiting.findLastIndex((group) => seen.includes(group));
  for (const group of waiting.slice(0, last + 1)) setState(group, "play");
}

function playFigures(entries: IntersectionObserverEntry[]) {
  for (const figure of seenIn(entries)) if (!stateOf(figure)) setState(figure, "play");
}

/**
 * Plays each `data-reveal` element once: a "text" group when its first line is on screen, a
 * "figure" when it can be watched. globals.css holds the motion.
 *
 * The server sends all text visible. Only groups below the screen are set to wait, so nothing
 * on screen flashes, and without JavaScript nothing is ever hidden.
 */
export function ScrollReveal() {
  useEffect(() => {
    showFocused(document.activeElement);

    const textObserver = new IntersectionObserver(playText, { rootMargin: "0px 0px -64px 0px" });
    for (const group of findAll('[data-reveal="text"]:not([data-reveal-state])')) {
      if (group.getBoundingClientRect().top < innerHeight) continue;
      setState(group, "wait");
      textObserver.observe(group);
    }

    // A figure draws once all of it is on screen. One taller than the screen never is, so it
    // also draws when its top reaches the middle.
    const figureObservers = [
      new IntersectionObserver(playFigures, { threshold: 1 }),
      new IntersectionObserver(playFigures, { rootMargin: "0px 0px -50% 0px" }),
    ];
    for (const figure of findAll('[data-reveal="figure"]')) {
      for (const observer of figureObservers) observer.observe(figure);
    }

    const onFocusIn = ({ target }: FocusEvent) => showFocused(target as Element);
    document.addEventListener("focusin", onFocusIn);

    return () => {
      textObserver.disconnect();
      for (const observer of figureObservers) observer.disconnect();
      document.removeEventListener("focusin", onFocusIn);
      // The footer stays on the page when the visitor moves to the article.
      for (const group of findWaiting()) delete group.dataset.revealState;
    };
  }, []);

  return null;
}
