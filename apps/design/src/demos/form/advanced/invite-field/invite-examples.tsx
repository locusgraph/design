import { InviteField, type InvitePerson } from "@locusgraph/components";
import { useState } from "react";

const team: InvitePerson[] = [
  { id: "ava", name: "Ava Chen" },
  { id: "marco", name: "Marco Rossi" },
  { id: "lena", name: "Lena Park" },
];

export function TeamInvite() {
  const [people, setPeople] = useState(team);
  return (
    <InviteField
      people={people}
      onInvite={(email) => setPeople((current) => [{ id: email, name: email }, ...current])}
    />
  );
}

export function EmptyInvite() {
  const [people, setPeople] = useState<InvitePerson[]>([]);
  return (
    <InviteField
      people={people}
      label="Invite your first teammate"
      onInvite={(email) => setPeople((current) => [{ id: email, name: email }, ...current])}
    />
  );
}

export function CrowdedInvite() {
  const crowd: InvitePerson[] = [
    "Noor Haddad",
    "Sam Okafor",
    "Ava Chen",
    "Marco Rossi",
    "Lena Park",
    "Ines Duarte",
  ].map((name) => ({ id: name, name }));
  return <InviteField people={crowd} maxAvatars={3} />;
}

export function DisabledInvite() {
  return <InviteField people={team} disabled />;
}
