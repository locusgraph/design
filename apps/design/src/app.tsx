import {
  DocsHeader,
  DocsNavList,
  DocsShell,
  DocsSidebar,
  OnThisPage,
  Toaster,
} from "@locusgraph/components";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  type DemoEntry,
  findDemoIndexEntry,
  prefetchDemoEntries,
  useDemoEntry,
} from "./registry/load-demos";
import { staticPageMeta } from "./seo/page-meta";
import { usePageHead } from "./seo/use-page-head";
import { ShellsPage } from "./shell/blocks/shells-page";
import { GenerativeUiPage } from "./shell/guides/generative-ui/generative-ui-page";
import { guidePages } from "./shell/guides/guide-pages";
import { ThemingPage } from "./shell/guides/theming/theming-page";
import { HomePage, homeSections } from "./shell/home-page";
import { LandingPage } from "./shell/landing/landing-page";
import { LocusDesignLogo } from "./shell/logo/locus-design-logo";
import { HeaderActions } from "./shell/nav/header-actions";
import { libraries, libraryEntries, libraryOfPath } from "./shell/nav/libraries";
import { PlaygroundLink, playgroundNavGroups } from "./shell/nav/playground-nav";
import { SearchDialog, useSearchShortcut } from "./shell/nav/search-dialog";
import { NotFoundPage } from "./shell/not-found-page";
import { DemoPage } from "./shell/page/demo-page";
import { usePageDocs } from "./shell/page/page-docs";
import { RouteAnnouncer } from "./shell/route-announcer";
import { colorSchemeOf, useDocumentTheme } from "./shell/theme/document-theme";
import { useSystemTheme } from "./shell/theme/system-theme";
import { readShellSettings, useLocation } from "./url-state";

const brand = {
  name: "locus",
  product: "design",
  icon: <span className="size-2.5 rotate-45 bg-foreground" />,
  href: "/",
  logo: <LocusDesignLogo />,
};

const headerLinks = [
  ...libraries.map(({ title, href }) => ({ title, href })),
  { title: "Shells", href: "/shells" },
  { title: "Theming", href: "/theming" },
  { title: "Generative UI", href: "/generative-ui" },
];

function useShownEntry(loaded: DemoEntry | undefined, isDemoPage: boolean) {
  const previous = useRef<DemoEntry | undefined>(undefined);
  if (loaded) previous.current = loaded;
  if (!isDemoPage) previous.current = undefined;
  return loaded ?? previous.current;
}

function usePrefetchLibrary(id: ReturnType<typeof libraryOfPath>["id"]) {
  useEffect(() => {
    const paths = libraryEntries(id).map((entry) => entry.path);
    const start = () => void prefetchDemoEntries(paths);
    const timer = globalThis.setTimeout(start, 1500);
    return () => globalThis.clearTimeout(timer);
  }, [id]);
}

export function App() {
  const { path, params } = useLocation();
  const settings = readShellSettings(params, useSystemTheme());
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const openSearch = useCallback((query = "") => {
    setSearchQuery(query);
    setSearchOpen(true);
  }, []);
  const openEmptySearch = useCallback(() => openSearch(), [openSearch]);
  useSearchShortcut(openEmptySearch);
  useDocumentTheme(settings.theme);
  const isDemoPage = findDemoIndexEntry(path) !== undefined;
  const loadedEntry = useDemoEntry(path);
  const entry = useShownEntry(loadedEntry, isDemoPage);
  const docs = usePageDocs(entry);
  const pageTitle = usePageHead(path, loadedEntry);
  const activeHref = `/${path}`;
  const isShellsPage = path === "shells";
  const isLandingPage = path === "";
  const isThemingPage = path === "theming";
  const isGenerativePage = path === "generative-ui";
  const isFullWidth = isShellsPage || isLandingPage || isThemingPage || isGenerativePage;
  const guidePage = guidePages[path];
  const isKnownPage = isDemoPage || staticPageMeta(path) !== undefined;
  const library = libraryOfPath(path);
  usePrefetchLibrary(library.id);
  const navGroups = playgroundNavGroups(library);
  const pageSections =
    docs?.sections ??
    (guidePage ? guidePage.sections : isDemoPage || !isKnownPage ? [] : homeSections(library));

  return (
    <>
      <DocsShell
        header={
          <DocsHeader
            brand={brand}
            links={headerLinks}
            activeHref={
              isShellsPage
                ? "/shells"
                : isThemingPage
                  ? "/theming"
                  : isGenerativePage
                    ? "/generative-ui"
                    : isLandingPage
                      ? "/"
                      : isKnownPage && !guidePage
                        ? library.href
                        : ""
            }
            linkComponent={PlaygroundLink}
            mobileNav={
              <DocsNavList
                groups={navGroups}
                activeHref={activeHref}
                linkComponent={PlaygroundLink}
              />
            }
          >
            <HeaderActions settings={settings} onSearch={openSearch} showPreviewSize={isDemoPage} />
          </DocsHeader>
        }
        sidebar={
          isFullWidth ? undefined : (
            <DocsSidebar
              groups={navGroups}
              activeHref={activeHref}
              linkComponent={PlaygroundLink}
            />
          )
        }
        aside={
          isFullWidth ? undefined : pageSections.length === 0 ? (
            <span aria-hidden="true" />
          ) : (
            <OnThisPage key={entry?.path ?? path} sections={pageSections} />
          )
        }
      >
        {isLandingPage ? (
          <LandingPage />
        ) : isShellsPage ? (
          <ShellsPage theme={settings.theme} />
        ) : guidePage ? (
          <guidePage.Page />
        ) : isThemingPage ? (
          <ThemingPage mode={colorSchemeOf(settings.theme)} />
        ) : isGenerativePage ? (
          <GenerativeUiPage />
        ) : entry && docs ? (
          <DemoPage entry={entry} docs={docs} params={params} settings={settings} />
        ) : isDemoPage ? (
          <div aria-busy="true" className="min-h-svh" />
        ) : !isKnownPage ? (
          <NotFoundPage path={path} onSearch={openEmptySearch} />
        ) : (
          <HomePage library={library} />
        )}
      </DocsShell>
      <RouteAnnouncer path={path} title={pageTitle} />
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} initialQuery={searchQuery} />
      <Toaster theme={colorSchemeOf(settings.theme)} />
    </>
  );
}
