import { cn, type PageSection } from "@locusgraph/components";
import { Fragment, type ReactNode } from "react";

const sectionCopy = [
  "Every request to the platform API carries a key. A key belongs to one organization and inherits the plan limits of that organization.",
  "Keys are shown once. Store them in your secret manager straight away, and give each agent or service its own key so you can revoke one without touching the rest.",
  "Usage is reported per key, so the dashboard can tell you which agent spent what, and alerts fire before a key runs out of quota.",
];

export function demoSections(prefix: string, nested = false): PageSection[] {
  return [
    { id: `${prefix}-overview`, title: "Overview" },
    { id: `${prefix}-create-a-key`, title: "Create a key" },
    { id: `${prefix}-scopes`, title: "Scopes" },
    { id: `${prefix}-rotate`, title: "Rotate a key", nested },
    { id: `${prefix}-revoke`, title: "Revoke a key" },
  ];
}

export function DemoArticle({ id, sections }: { id: string; sections: PageSection[] }) {
  return (
    <div className="min-w-0">
      <header className="mb-8 flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight">API keys</h1>
        <p className="text-sm text-muted-foreground">
          Create keys for agents and services, and limit what each key can do.
        </p>
        <div className="mt-4 h-40 border bg-surface" />
      </header>
      <article id={id} className="typeset locus-typeset-docs">
        {sections.map((section) => (
          <Fragment key={section.id}>
            {section.nested ? (
              <h3 id={section.id}>{section.title}</h3>
            ) : (
              <h2 id={section.id}>{section.title}</h2>
            )}
            {sectionCopy.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Fragment>
        ))}
      </article>
      <div className="mt-12 flex h-80 flex-col gap-3 border-t pt-6">
        <p className="text-sm font-medium">Related guides</p>
        <div className="h-20 border bg-surface" />
      </div>
    </div>
  );
}

export function ReadingFrame({
  scrollId,
  className,
  children,
  outside,
}: {
  scrollId: string;
  className?: string;
  children: ReactNode;
  outside?: ReactNode;
}) {
  return (
    <div className="relative h-[440px] w-full max-w-2xl overflow-hidden border bg-background [transform:translateZ(0)]">
      <div id={scrollId} className={cn("h-full overflow-y-auto px-6 py-8", className)}>
        {children}
      </div>
      {outside}
    </div>
  );
}
