import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { CreateGroup } from "../create-group/create-group";

const people = [
  { id: "ava", name: "Ava Chen", team: "Design" },
  { id: "marco", name: "Marco Rossi", team: "Engineering" },
];

describe("CreateGroup", () => {
  it("starts closed as a single key with its section inert", () => {
    const html = renderToStaticMarkup(<CreateGroup people={people} />);
    expect(html).toContain('data-state="closed"');
    expect(html).toContain("New group");
    expect(html).toContain('aria-expanded="false"');
    expect(html).toMatch(/id="[^"]+" inert=""/);
  });

  it("lists people with a disabled next until someone is picked", () => {
    const html = renderToStaticMarkup(<CreateGroup people={people} defaultStep="people" />);
    expect(html).toContain("Add people");
    expect(html).toContain("Ava Chen");
    expect(html).toContain('aria-pressed="false"');
    expect(html).toMatch(/<button[^>]*disabled[^>]*>(?:(?!<\/button>).)*Next/);
  });

  it("shows picked people in the header and colours on the name step", () => {
    const html = renderToStaticMarkup(
      <CreateGroup people={people} defaultStep="name" defaultMembers={["ava"]} />
    );
    expect(html).toContain("Name the group");
    expect(html).toContain('aria-label="1 selected"');
    expect(html).toContain('role="radiogroup"');
    expect(html).toContain('aria-checked="true"');
  });
});
