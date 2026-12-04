const blogParagraphs = [
  "Most agent teams do not run out of ideas. They run out of the hours it takes to turn an idea into a result they can trust, and the gap grows with every experiment that never ships.",
  "The pattern repeats in every team we talk to: a promising run, a week of glue code, a result nobody can reproduce, and a decision made on instinct because the evidence arrived too late.",
  "Closing that gap is less about faster models and more about the loop around them: how quickly a question becomes a run, a run becomes a number, and a number becomes a decision.",
];

export const blogArticleSections = [
  { id: "the-real-bottleneck", title: "The real bottleneck is execution, not ideas" },
  { id: "where-time-goes", title: "Where the hours actually go" },
  { id: "memory-as-infrastructure", title: "Memory as infrastructure" },
  { id: "shorter-loops", title: "Shorter loops, better decisions" },
  { id: "what-changes", title: "What changes for research teams" },
];

function BlogSection({ id, title }: { id: string; title: string }) {
  return (
    <>
      <h2 id={id}>{title}</h2>
      {blogParagraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </>
  );
}

export function BlogArticle() {
  return (
    <main className="mx-auto flex w-full max-w-160 flex-col gap-2 px-6 py-16">
      <p className="text-xs text-muted-foreground">Research · 6 min read</p>
      <h1 className="text-4xl font-semibold tracking-tight">
        The real bottleneck in AI research is execution
      </h1>
      <p className="text-muted-foreground">
        Why the teams that ship fastest treat the loop around the model as the product.
      </p>
      <div className="h-64 border bg-surface" />
      <article id="blog-article-body" className="typeset locus-typeset-docs mt-8">
        {blogArticleSections.map((section) => (
          <BlogSection key={section.id} id={section.id} title={section.title} />
        ))}
      </article>
      <section className="mt-24 flex flex-col gap-4 border-t pt-10">
        <h2 className="text-lg font-semibold">Related articles</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="h-40 border bg-surface" />
          <div className="h-40 border bg-surface" />
        </div>
      </section>
      <footer className="mt-16 flex min-h-[80svh] items-end border-t pt-10 text-xs text-muted-foreground">
        locus blog
      </footer>
    </main>
  );
}
