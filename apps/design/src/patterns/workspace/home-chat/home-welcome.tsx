import { LocusGraphMark } from "@locusgraph/brand";
import { greetingFor, type HomeRow } from "./home-chat-data";
import { HomeRows, HomeSection } from "./home-rows";

type HomeWelcomeProps = {
  name: string;
  now: Date;
  locale?: string;
  today: HomeRow[];
  history: string[];
  onReopen: (question: string) => void;
};

function summaryLine(today: HomeRow[]) {
  if (today.length === 0) return "Nothing needs you right now. A good day to learn something.";
  const urgent = today.filter((row) => row.urgent).length;
  const things = `${today.length} ${today.length === 1 ? "thing" : "things"} on your plate`;
  return `${things}${urgent ? `, ${urgent} due today` : ""}. The rest can wait.`;
}

function HomeWelcome({ name, now, locale, today, history, onReopen }: HomeWelcomeProps) {
  const date = now.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long" });
  return (
    <div className="animate-[locus-enter-rise_300ms_var(--ease-locus-out)] motion-reduce:animate-none">
      <LocusGraphMark aria-hidden className="mb-4.5 size-14 text-foreground/90" />
      <p className="text-[0.8125rem] text-faint">{date}</p>
      <h1 className="mt-1 font-heading text-3xl font-semibold tracking-[-0.025em] text-balance">
        {greetingFor(now.getHours())}, {name}.
      </h1>
      <p className="mt-2.5 text-[0.95rem] leading-relaxed text-pretty text-muted-foreground">
        {summaryLine(today)}
      </p>
      {today.length > 0 ? (
        <HomeSection id="home-today" title="Today">
          <HomeRows rows={today.slice(0, 4)} />
        </HomeSection>
      ) : null}
      {history.length > 0 ? (
        <HomeSection id="home-earlier" title="Earlier">
          <ul className="flex flex-col gap-0.5">
            {history.slice(0, 3).map((question) => (
              <li key={question}>
                <button
                  type="button"
                  onClick={() => onReopen(question)}
                  className="max-w-full truncate py-1 text-left text-sm text-muted-foreground locus-focus-ring [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground"
                >
                  {question}
                </button>
              </li>
            ))}
          </ul>
        </HomeSection>
      ) : null}
    </div>
  );
}

export { HomeWelcome, type HomeWelcomeProps };
