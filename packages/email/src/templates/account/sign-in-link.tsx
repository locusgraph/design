import { defineEmail } from "../../kit/text/define-email";
import type { WithOverrides } from "../../kit/text/overrides";

export type SignInLinkEmailData = {
  signInUrl: string;
  expiresInMinutes: number;
};

export type SignInLinkEmailProps = WithOverrides<SignInLinkEmailData>;

function minutes(count: number) {
  return count === 1 ? "1 minute" : `${count} minutes`;
}

export const { Component: SignInLinkEmail, render: signInLinkEmail } =
  defineEmail<SignInLinkEmailData>({
    text: {
      subject: (p) => `Sign in to ${p.brandName}`,
      preview: (p) => `Your sign-in link expires in ${minutes(p.expiresInMinutes)}`,
      label: "Account",
      heading: (p) => `Sign in to ${p.brandName}`,
      body: (p) => `Use the button below to sign in to your ${p.brandName} account.`,
      button: "Sign in",
      note: (p) => `This link expires in ${minutes(p.expiresInMinutes)}.`,
      footer: "If you did not ask to sign in, you can ignore this email.",
    },
    actionUrl: (p) => p.signInUrl,
    showFullActionUrl: true,
  });
