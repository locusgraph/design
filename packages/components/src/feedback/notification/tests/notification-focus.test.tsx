import { act, useState } from "react";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { installDom, type Mounted, mount, reduceMotion } from "../../../tests/support/dom";
import type { Notification } from "../model/notification-model";
import { NotificationList } from "../notification-list";

beforeAll(() => {
  installDom();
  reduceMotion();
});

const now = new Date("2026-12-04T12:00:00Z");
const inbox: Notification[] = ["first", "second", "third"].map((title, index) => ({
  id: title,
  category: "needs",
  title,
  at: new Date(now.getTime() - index * 60_000),
}));

function Inbox() {
  const [items, setItems] = useState(inbox);
  return (
    <NotificationList
      items={items}
      now={now}
      grouped={false}
      onDone={(done) => setItems((current) => current.filter((item) => item.id !== done.id))}
    />
  );
}

function rows(container: HTMLElement) {
  return [...container.querySelectorAll<HTMLElement>("[data-notification-row]")];
}

async function settle() {
  await act(async () => new Promise((resolve) => setTimeout(resolve, 10)));
}

async function pressE(target: HTMLElement) {
  await act(async () => {
    target.dispatchEvent(new KeyboardEvent("keydown", { key: "e", bubbles: true }));
  });
  await settle();
}

let mounted: Mounted | undefined;
afterEach(async () => {
  await mounted?.unmount();
});

describe("notification list focus", () => {
  it("moves focus to the next row when a row is marked done with the mouse", async () => {
    mounted = await mount(<Inbox />);
    const done = mounted.container.querySelector<HTMLButtonElement>('[aria-label="Mark done"]');
    await act(async () => {
      done?.focus();
      done?.click();
    });
    await settle();
    expect(rows(mounted.container)).toHaveLength(2);
    expect(document.activeElement).toBe(rows(mounted.container)[0]);
  });

  it("keeps focus in the list when the last row is marked done with E", async () => {
    mounted = await mount(<Inbox />);
    const last = rows(mounted.container)[2];
    last?.focus();
    if (last) await pressE(last);
    expect(rows(mounted.container)).toHaveLength(2);
    expect(document.activeElement).toBe(rows(mounted.container)[1]);
  });

  it("focuses the empty state once every row is done", async () => {
    mounted = await mount(<Inbox />);
    for (let left = 3; left > 0; left--) {
      const row = rows(mounted.container)[0];
      row?.focus();
      if (row) await pressE(row);
    }
    const empty = mounted.container.querySelector('[data-slot="notification-empty"]');
    expect(empty).not.toBeNull();
    expect(document.activeElement).toBe(empty);
  });
});
