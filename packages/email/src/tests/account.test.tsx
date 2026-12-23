import { describe, expect, it } from "vitest";
import { createEmails, emailTemplates, signInLinkEmail, welcomeEmail } from "../index";

describe("account emails", () => {
  it("welcomes a new user by name and links to the dashboard", () => {
    const welcome = welcomeEmail({
      userName: "Dana",
      dashboardUrl: "https://d",
      docsUrl: "https://docs",
    });
    expect(welcome.subject).toBe("Welcome to LocusGraph");
    expect(welcome.text).toContain("Welcome, Dana");
    expect(welcome.text).toContain("Open dashboard: https://d");
    expect(welcome.text).toContain("Read the docs for a quick start and guides: https://docs");
  });

  it("names the product a SpendGraph user signed up for", () => {
    const welcome = welcomeEmail({
      product: "spendgraph",
      userName: "Dana",
      dashboardUrl: "https://d",
      docsUrl: "https://docs",
    });
    expect(welcome.subject).toBe("Welcome to SpendGraph");
    expect(welcome.text).toContain("Your SpendGraph account is ready.");
  });

  it("replaces the body when the app passes an override", () => {
    const welcome = welcomeEmail({
      product: "spendgraph",
      userName: "Dana",
      dashboardUrl: "https://d",
      docsUrl: "https://docs",
      overrides: { body: "Connect your first agent to start tracking spend." },
    });
    expect(welcome.text).toContain("Connect your first agent to start tracking spend.");
    expect(welcome.text).not.toContain("API key");
    expect(welcome.text).toContain("Open dashboard: https://d");
  });

  it("renders a sign-in link with the full url and the expiry in html and text", () => {
    const signInUrl = "https://accounts.locusgraph.com/sign-in/verify?token=abc123&next=%2Fapp";
    const email = signInLinkEmail({ signInUrl, expiresInMinutes: 15 });
    expect(email.subject).toBe("Sign in to LocusGraph");
    expect(email.html).toContain(
      'href="https://accounts.locusgraph.com/sign-in/verify?token=abc123&amp;next=%2Fapp"'
    );
    expect(email.html).toContain(">Sign in</a>");
    expect(email.html).toContain(
      ">https://accounts.locusgraph.com/sign-in/verify?token=abc123&amp;next=%2Fapp</a>"
    );
    expect(email.html).toContain("This link expires in 15 minutes.");
    expect(email.html).toContain(
      "Use the button below to sign in to LocusGraph. If you don&#x27;t have an account yet, this creates one."
    );
    expect(email.html).toContain("If you did not ask for this link, you can ignore this email.");
    expect(email.text).toContain(`Sign in: ${signInUrl}`);
    expect(email.text).toContain("This link expires in 15 minutes.");
    expect(email.text).toContain(
      "Use the button below to sign in to LocusGraph. If you don't have an account yet, this creates one."
    );
    expect(email.text).not.toContain("your LocusGraph account");
    expect(email.text).toContain("If you did not ask for this link, you can ignore this email.");
    expect(email.text).not.toContain("<");
  });

  it("says one minute in the singular", () => {
    const email = signInLinkEmail({ signInUrl: "https://s", expiresInMinutes: 1 });
    expect(email.text).toContain("This link expires in 1 minute.");
  });

  it("escapes unsafe input in the sign-in html", () => {
    const signInUrl = 'https://s/x?a="><script>alert(1)</script>';
    const email = signInLinkEmail({ signInUrl, expiresInMinutes: 10 });
    expect(email.html).not.toContain("<script>");
    expect(email.html).toContain("&lt;script&gt;");
    expect(email.html).toContain("&quot;&gt;");
    expect(email.text).toContain(`Sign in: ${signInUrl}`);
  });

  it("brands the sign-in link and is reachable through createEmails", () => {
    expect(emailTemplates.signInLink).toBe(signInLinkEmail);
    const email = createEmails({ product: "spendgraph" }).signInLink({
      signInUrl: "https://s",
      expiresInMinutes: 10,
    });
    expect(email.subject).toBe("Sign in to SpendGraph");
    expect(email.text).toContain(
      "Use the button below to sign in to SpendGraph. If you don't have an account yet, this creates one."
    );
    expect(email.text).not.toContain("your SpendGraph account");
  });
});
