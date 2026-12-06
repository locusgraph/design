import type { Icon } from "@phosphor-icons/react";
import {
  CalendarBlank as CalendarIcon,
  GoogleDriveLogo as DriveIcon,
  EnvelopeSimple as EmailIcon,
  FigmaLogo as FigmaIcon,
  GithubLogo as GithubIcon,
  SlackLogo as SlackIcon,
} from "@phosphor-icons/react/ssr";

type PersonalProfile = {
  name: string;
  pronouns: string;
  title: string;
  location: string;
  timezone: string;
  oneLine: string;
  bio: string;
  skills: string[];
  askMeAbout: string[];
};

type Connector = { id: string; name: string; icon: Icon; does: string; reads: string };

type GroupAlerts = "all" | "mentions" | "off";

type PersonalGroup = {
  id: string;
  name: string;
  about: string;
  members: string[];
  team?: boolean;
  joined: boolean;
};

type NotificationPreferences = {
  mentions: boolean;
  updates: boolean;
  wins: boolean;
  digest: boolean;
  digestAt: string;
  weekly: boolean;
  quietHours: string;
};

type PrivacyPreferences = { showNow: boolean; shareWeek: boolean; remember: boolean };

const sampleProfile: PersonalProfile = {
  name: "Pema Wangmo",
  pronouns: "she/her",
  title: "Designer",
  location: "Thimphu",
  timezone: "BTT (UTC+6)",
  oneLine: "I draw the pictures and set the type that make a brand feel at home.",
  bio: "Illustration, lettering and brand systems. Happiest with a pencil and a deadline far enough away to try three directions.",
  skills: ["Illustration", "Typography", "Figma"],
  askMeAbout: ["Dzongkha lettering", "Picture style"],
};

const sampleTimezones = [
  "BTT (UTC+6)",
  "IST (UTC+5:30)",
  "NPT (UTC+5:45)",
  "ICT (UTC+7)",
  "GMT (UTC+0)",
  "CET (UTC+1)",
  "EST (UTC−5)",
  "PST (UTC−8)",
];

const sampleConnectors: Connector[] = [
  {
    id: "calendar",
    name: "Google Calendar",
    icon: CalendarIcon,
    does: "Plans your day around your meetings and suggests focus blocks.",
    reads: "Free/busy and event titles",
  },
  {
    id: "gmail",
    name: "Gmail",
    icon: EmailIcon,
    does: "Turn a client email into a task or an expense in one step.",
    reads: "Only emails you forward",
  },
  {
    id: "slack",
    name: "Slack",
    icon: SlackIcon,
    does: "Get Needs you items as DMs, and share pages into channels.",
    reads: "Your DMs with the bot",
  },
  {
    id: "figma",
    name: "Figma",
    icon: FigmaIcon,
    does: "Link frames to tasks; new versions show on the project feed.",
    reads: "Files you link",
  },
  {
    id: "drive",
    name: "Google Drive",
    icon: DriveIcon,
    does: "Attach Drive files to tasks and pages without copying them.",
    reads: "Files you pick",
  },
  {
    id: "github",
    name: "GitHub",
    icon: GithubIcon,
    does: "Pull requests close the tasks they mention.",
    reads: "Repos you choose",
  },
];

const sampleConnected = ["figma", "calendar"];

const sampleGroups: PersonalGroup[] = [
  {
    id: "design",
    name: "Design",
    about: "Your team. Set by your admin.",
    members: ["Pema", "Tashi", "Dechen"],
    team: true,
    joined: true,
  },
  {
    id: "type",
    name: "Dzongkha type circle",
    about: "Lettering, fonts and setting two scripts side by side. Fortnightly crit.",
    members: ["Pema", "Tashi"],
    joined: true,
  },
  {
    id: "pitch",
    name: "Pitch club",
    about: "Dry-run a pitch on Thursday, get three notes back by Friday.",
    members: ["Karma", "Dechen"],
    joined: false,
  },
  {
    id: "field",
    name: "Field research",
    about: "Interviews, transcripts and turning them into themes.",
    members: ["Ugyen", "Dechen"],
    joined: false,
  },
];

const sampleNotificationPreferences: NotificationPreferences = {
  mentions: true,
  updates: true,
  wins: true,
  digest: true,
  digestAt: "08:30",
  weekly: true,
  quietHours: "21-08",
};

const samplePrivacy: PrivacyPreferences = { showNow: true, shareWeek: true, remember: true };

export {
  type Connector,
  type GroupAlerts,
  type NotificationPreferences,
  type PersonalGroup,
  type PersonalProfile,
  type PrivacyPreferences,
  sampleConnected,
  sampleConnectors,
  sampleGroups,
  sampleNotificationPreferences,
  samplePrivacy,
  sampleProfile,
  sampleTimezones,
};
