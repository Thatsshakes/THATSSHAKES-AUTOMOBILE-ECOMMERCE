"use client";

import { useRouter } from "next/navigation";
import { supabase } from "../../../lib/supabase";

export default function SignOutButton({ onDone }) {
  const router = useRouter();

  const handleSignOut = async () => {
    onDone?.(); // close the panel
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <div className="border-t border-orange-100">
      <button
        type="button"
        role="menuitem"
        onClick={handleSignOut}
        className="w-full py-3 text-sm font-semibold text-orange-400 active:text-black hover:bg-orange-50 cursor-pointer transition-colors"
      >
        Logout
      </button>
    </div>
  );
}
