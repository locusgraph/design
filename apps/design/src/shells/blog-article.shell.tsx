import { OnThisPage, ThemeToggle } from "@locusgraph/components";
import { BlogArticle, blogArticleSections } from "./content/blog-article";
import { useShellTheme } from "./content/use-shell-theme";
import { defineShell } from "./registry/define-shell";

function BlogArticleShell() {
  const [theme, setTheme] = useShellTheme();
  return (
    <div className="min-h-svh bg-background text-foreground">
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b bg-background/90 px-6 backdrop-blur">
        <span className="text-sm font-semibold">locus blog</span>
        <ThemeToggle theme={theme} onThemeChange={setTheme} />
      </header>
      <OnThisPage
        variant="rail"
        placement="left"
        sections={blogArticleSections}
        contentId="blog-article-body"
      />
      <BlogArticle />
    </div>
  );
}

export default defineShell({
  title: "Article Shell",
  description:
    "A long-form article with the On This Page rail: it appears at the first heading, fills per section and leaves when the article ends.",
  importLine: 'import { OnThisPage } from "@locusgraph/components";',
  component: BlogArticleShell,
});
