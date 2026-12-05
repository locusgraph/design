import { AccountMenu, DropdownMenuItem, DropdownMenuShortcut } from "@locusgraph/components";
import {
  UserCircle as ProfileIcon,
  GearSix as SettingsIcon,
  Keyboard as ShortcutsIcon,
  SignOut as SignOutIcon,
} from "@phosphor-icons/react/ssr";

function WorkspaceAccount() {
  return (
    <AccountMenu name="Pema Wangmo" email="pema@phel.studio">
      <DropdownMenuItem>
        <ProfileIcon weight="bold" aria-hidden />
        Profile
      </DropdownMenuItem>
      <DropdownMenuItem>
        <SettingsIcon weight="bold" aria-hidden />
        Settings
        <DropdownMenuShortcut>⌘,</DropdownMenuShortcut>
      </DropdownMenuItem>
      <DropdownMenuItem>
        <ShortcutsIcon weight="bold" aria-hidden />
        Keyboard shortcuts
        <DropdownMenuShortcut>?</DropdownMenuShortcut>
      </DropdownMenuItem>
      <DropdownMenuItem>
        <SignOutIcon weight="bold" aria-hidden />
        Sign out
      </DropdownMenuItem>
    </AccountMenu>
  );
}

export { WorkspaceAccount };
