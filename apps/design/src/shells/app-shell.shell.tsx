import {
  AccountMenu,
  AppHeader,
  type AppNavGroup,
  type AppNavItem,
  AppShell,
  AppSidebar,
  Breadcrumbs,
  Button,
  CommandHint,
  DropdownMenuItem,
  HeaderDivider,
  ThemeToggle,
} from "@locusgraph/components";
import {
  ArrowUpRight as ArrowUpRightIcon,
  CreditCard as CreditCardIcon,
  BookOpen as DocsIcon,
  FileText as FileTextIcon,
  Gauge as GaugeIcon,
  Key as KeyRoundIcon,
  SquaresFour as LayoutGridIcon,
  GearSix as SettingsIcon,
  SignOut as SignOutIcon,
  Users as UsersIcon,
} from "@phosphor-icons/react/ssr";
import { BillingOverview } from "./content/billing-overview";
import { useShellTheme } from "./content/use-shell-theme";
import { defineShell } from "./registry/define-shell";

const groups: AppNavGroup[] = [
  {
    label: "Workspace",
    items: [
      { title: "Overview", href: "#overview", icon: LayoutGridIcon, motion: "grow" },
      { title: "Members", href: "#members", icon: UsersIcon, motion: "grow" },
      { title: "API keys", href: "#keys", icon: KeyRoundIcon, motion: "turn" },
    ],
  },
  {
    label: "Billing",
    items: [
      { title: "Plan", href: "#billing", icon: CreditCardIcon, motion: "lift" },
      { title: "Invoices", href: "#invoices", icon: FileTextIcon, motion: "tip", count: 2 },
      { title: "Usage", href: "#usage", icon: GaugeIcon, motion: "flip" },
    ],
  },
];

const bottomItems: AppNavItem[] = [
  {
    title: "Docs",
    href: "https://design.locusgraph.com",
    icon: DocsIcon,
    motion: "open",
    external: true,
  },
  { title: "Settings", href: "#settings", icon: SettingsIcon, motion: "turn" },
];

function AccountsShell() {
  const [theme, setTheme] = useShellTheme();
  return (
    <AppShell
      sidebar={
        <AppSidebar
          brand={{
            title: "locus",
            subtitle: "Accounts",
            icon: <span className="size-2.5 rotate-45 bg-foreground" />,
            href: "#overview",
          }}
          groups={groups}
          bottomItems={bottomItems}
          activeHref="#billing"
        />
      }
      header={
        <AppHeader
          breadcrumbs={
            <Breadcrumbs items={[{ label: "Billing", href: "#billing" }, { label: "Plan" }]} />
          }
        >
          <CommandHint />
          <ThemeToggle theme={theme} onThemeChange={setTheme} />
          <HeaderDivider />
          <AccountMenu name="Sonam Dorji" email="sonam@acme.example">
            <DropdownMenuItem>
              <SettingsIcon weight="bold" aria-hidden />
              Account settings
            </DropdownMenuItem>
            <DropdownMenuItem>
              <SignOutIcon weight="bold" aria-hidden />
              Sign out
            </DropdownMenuItem>
          </AccountMenu>
        </AppHeader>
      }
    >
      <div className="flex max-w-4xl flex-wrap items-end justify-between gap-4 pb-8">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight">Plan and billing</h1>
          <p className="text-sm text-muted-foreground">Seats, usage and invoices for Acme Inc.</p>
        </div>
        <Button variant="outline" size="sm">
          Compare plans
          <ArrowUpRightIcon weight="bold" aria-hidden data-icon-motion="lean-right" />
        </Button>
      </div>
      <BillingOverview />
    </AppShell>
  );
}

export default defineShell({
  title: "App Shell",
  description:
    "Full-bleed sidebar on a hairline that collapses to icons. The brand row holds the collapse control (⌘B), and collapsed, the logo tile turns into the expand button on hover. Nav items take an optional `count` and a `motion`: each icon acts out its place on hover (the key turns, the invoice tips, the gauge flips), rows dip on press, and all of it stands still under reduced motion. The header keeps the breadcrumb, then quiet controls ending in the `AccountMenu`, whose avatar carries your presence. For the accounts app.",
  importLine:
    'import { AccountMenu, AppHeader, AppShell, AppSidebar } from "@locusgraph/components";',
  component: AccountsShell,
});
