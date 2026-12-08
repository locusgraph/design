import { defineEmail } from "../../kit/text/define-email";
import type { WithOverrides } from "../../kit/text/overrides";

export type AgentShareRole = "read" | "write";

export type AgentShareInviteEmailData = {
  invitedBy?: string;
  agentName: string;
  role: AgentShareRole;
  acceptUrl: string;
  expiresOn: string;
};

export type AgentShareInviteEmailProps = WithOverrides<AgentShareInviteEmailData>;

const roleAllows: Record<AgentShareRole, string> = {
  read: "With read access you can see the agent, its history and its lessons, and load its skill.",
  write:
    "With write access you can do everything read access allows, and also record runs, propose lessons and upload new skill versions.",
};

function sharedLine(data: AgentShareInviteEmailData) {
  return data.invitedBy
    ? `${data.invitedBy} shared the agent ${data.agentName} with you`
    : `The agent ${data.agentName} was shared with you`;
}

export const { Component: AgentShareInviteEmail, render: agentShareInviteEmail } =
  defineEmail<AgentShareInviteEmailData>({
    text: {
      subject: sharedLine,
      preview: (p) => roleAllows[p.role],
      label: "Shared agent",
      heading: sharedLine,
      body: (p) =>
        `${roleAllows[p.role]} Sign in to ${p.brandName} with the email address this message was sent to, then accept.`,
      button: "View invitation",
      footer: (p) =>
        `The invitation expires on ${p.expiresOn}. If you did not expect it, ignore this email.`,
    },
    actionUrl: (p) => p.acceptUrl,
  });
