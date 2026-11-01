"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { RiMailLine, RiArrowRightLine } from "react-icons/ri";
import { FcGoogle } from "react-icons/fc";
import { supabase } from "../../lib/supabase";
import { AuthField, PasswordField } from "./AuthField";

export default function SignInForm({ onSwitch }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({ email, password });

    setLoading(false);
    if (error) {
      setError(error.message);
      return;
    }
    router.push("/"); // go to the homepage
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <AuthField
        label="Email"
        icon={RiMailLine}
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        autoComplete="email"
      />

      <PasswordField
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Enter your password"
        autoComplete="current-password"
      />

      <div className="anim-in text-right -mt-2">
        <a href="#" className="text-sm text-orange-500 hover:text-orange-700 active:text-black hover:underline">
          Forgot password?
        </a>
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="anim-in w-full cursor-pointer bg-orange-400 hover:bg-orange-600 active:bg-black disabled:opacity-60 text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2 transition-colors"
      >
        {loading ? "Please wait…" : "Sign in"}
        {!loading && <RiArrowRightLine className="w-4 h-4" />}
      </button>

      <button
        type="button"
        className="anim-in w-full cursor-pointer bg-white hover:bg-gray-50 active:bg-gray-100 border border-gray-300 text-gray-800 font-medium py-3 rounded-lg flex items-center justify-center gap-2 transition-colors"
      >
        <FcGoogle className="w-5 h-5" />
        Continue with Google
      </button>

      <p className="anim-in text-center text-sm text-gray-500">
        Don’t have an account?{" "}
        <button
          type="button"
          onClick={onSwitch}
          className="text-orange-500 cursor-pointer hover:text-orange-700 active:text-black hover:underline font-medium"
        >
          Create one/Sign up
        </button>
      </p>
    </form>
  );
}
