"use client";

import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import { RiUserFollowLine } from "react-icons/ri";
import { RiUserLine } from "react-icons/ri";
import useAuthUser from "./useAuthUser";
import useClickOutside from "./useClickOutside";
import AccountMenuButton from "./AccountMenuButton";
import AccountMenuLinks from "./AccountMenuLinks";
import SignOutButton from "./SignOutButton";

export default function AccountMenu() {
  const { user, ready } = useAuthUser();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const close = useCallback(() => setOpen(false), []);

  useClickOutside(wrapRef, close, open);

  // Still checking who is signed in
  if (!ready) {
    return (
      <div className="px-2 py-1.5">
        <RiUserFollowLine className="w-6 h-6 text-orange-500" />
      </div>
    );
  }

  // Nobody signed in: icon + "Sign in" goes to the login page
  if (!user) {
    return (
      <Link
        href="/login"
        aria-label="Sign in"
        className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium text-gray-800 hover:bg-gray-100 transition-colors"
      >
        <RiUserLine className="w-6 h-6 text-orange-500" />
        <span className="hidden lg:inline">Sign in</span>
      </Link>
    );
  }

  // Signed in: "Hi, name" with the dropdown
  const fullName = user.user_metadata?.full_name || user.email?.split("@")[0] || "Account";
  const firstName = fullName.split(" ")[0];

  return (
    <div ref={wrapRef} className="relative">
      <AccountMenuButton name={firstName} open={open} onClick={() => setOpen((v) => !v)} />

      <div
        role="menu"
        className={`absolute right-0 mt-2 w-56 rounded-lg border border-orange-100 bg-white shadow-lg z-50 origin-top-right transition duration-150 ${
          open
            ? "opacity-100 scale-100 pointer-events-auto"
            : "opacity-0 scale-95 pointer-events-none"
        }`}
      >
        <AccountMenuLinks onNavigate={close} />
        <SignOutButton onDone={close} />
      </div>
    </div>
  );
}
