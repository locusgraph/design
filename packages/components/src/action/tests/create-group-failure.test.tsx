import { act } from "react";
import { beforeAll, describe, expect, it } from "vitest";
import { installDom, mount, reduceMotion, typeInto } from "../../tests/support/dom";
import { CreateGroup } from "../create-group/create-group";

beforeAll(() => {
  installDom();
  reduceMotion();
});

describe("CreateGroup when creating fails", () => {
  it("returns to the name step so the user can try again", async () => {
    const mounted = await mount(
      <CreateGroup
        people={[{ id: "ava", name: "Ava Chen" }]}
        defaultStep="name"
        defaultMembers={["ava"]}
        onCreate={() => Promise.reject(new Error("offline"))}
      />
    );
    const input = mounted.container.querySelector<HTMLInputElement>("input[maxlength]");
    await act(async () => {
      if (input) typeInto(input, "Design");
    });
    const create = [...mounted.container.querySelectorAll("button")].find((button) =>
      button.textContent?.includes("Create group")
    );
    await act(async () => {
      create?.click();
    });
    const group = mounted.container.querySelector('[data-slot="create-group"]');
    expect(group?.getAttribute("data-state")).toBe("name");
    await mounted.unmount();
  });
});
