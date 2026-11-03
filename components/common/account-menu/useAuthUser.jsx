import { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabase";

export default function useAuthUser() {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false); // false until we know if someone is signed in

  useEffect(() => {
    let active = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setUser(data.session?.user ?? null);
      setReady(true);
    });

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setReady(true);
    });

    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, []);

  return { user, ready };
}
