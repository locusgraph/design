import { act } from "react";
import { beforeAll, describe, expect, it } from "vitest";
import { installDom, mount, reduceMotion, typeInto } from "../../../tests/support/dom";
import { InviteField } from "../invite-field";

beforeAll(() => {
  installDom();
  reduceMotion();
});

async function openAndType(container: HTMLElement) {
  await act(async () => {
    container.querySelector<HTMLButtonElement>("button[aria-expanded]")?.click();
  });
  const input = container.querySelector<HTMLInputElement>('input[type="email"]');
  await act(async () => {
    if (input) typeInto(input, "ana@example.com");
  });
  return input;
}

describe("InviteField", () => {
  it("sends one invite when Send is clicked twice while the first is in flight", async () => {
    const sent: string[] = [];
    let finish = () => {};
    const mounted = await mount(
      <InviteField
        onInvite={(email) => {
          sent.push(email);
          return new Promise<void>((resolve) => {
            finish = resolve;
          });
        }}
      />
    );
    await openAndType(mounted.container);
    const send = [...mounted.container.querySelectorAll("button")].find((button) =>
      button.textContent?.includes("Send")
    );
    for (const _ of [1, 2]) {
      await act(async () => {
        send?.click();
      });
    }
    await act(async () => finish());
    expect(sent).toEqual(["ana@example.com"]);
    await mounted.unmount();
  });

  it("stays open for another try when the invite fails", async () => {
    const mounted = await mount(<InviteField onInvite={() => Promise.reject(new Error("no"))} />);
    const input = await openAndType(mounted.container);
    await act(async () => {
      input?.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    });
    expect(mounted.container.textContent).not.toContain("Sent");
    expect(input?.getAttribute("aria-invalid")).toBe("true");
    expect(input?.value).toBe("ana@example.com");
    await mounted.unmount();
  });
});
