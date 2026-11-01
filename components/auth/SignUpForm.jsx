"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { RiMailLine, RiUserLine, RiLockLine, RiArrowRightLine } from "react-icons/ri";
import { FcGoogle } from "react-icons/fc";
import { supabase } from "../../lib/supabase";
import { AuthField, PasswordField } from "./AuthField";

const STRENGTH_LABELS = ["", "Weak", "Fair", "Good", "Strong"];
const STRENGTH_COLORS = ["bg-gray-200", "bg-red-400", "bg-orange-400", "bg-yellow-400", "bg-green-500"];

function getStrength(pw) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score;
}

export default function SignUpForm({ onSwitch }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);
  const score = getStrength(password);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setInfo("");

    if (password.length < 8) {
      setError("Use at least 8 characters for your password.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords don’t match.");
      return;
    }

    setLoading(true);
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: name } },
    });
    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }
    if (data.session) {
      router.push("/"); // signed in straight away
    } else {
      setInfo("Account created! Check your email to confirm it, then sign in.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <AuthField
        label="Full name"
        icon={RiUserLine}
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your full name"
        autoComplete="name"
      />

      <AuthField
        label="Email"
        icon={RiMailLine}
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        autoComplete="email"
      />

      <div>
        <PasswordField
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Create a password"
          autoComplete="new-password"
        />
        {password && (
          <div className="mt-2">
            <div className="flex gap-1">
              {[1, 2, 3, 4].map((i) => (
                <span
                  key={i}
                  className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                    i <= score ? STRENGTH_COLORS[score] : "bg-gray-200"
                  }`}
                />
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-1">{STRENGTH_LABELS[score] || "Too short"}</p>
          </div>
        )}
      </div>

      <PasswordField
        label="Confirm password"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
        placeholder="Repeat your password"
        autoComplete="new-password"
      />

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
      {info && <p className="text-sm text-green-600">{info}</p>}

      <button
        type="submit"
        disabled={loading}
        className="anim-in w-full cursor-pointer bg-orange-400 hover:bg-orange-600 active:bg-black disabled:opacity-60 text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2 transition-colors"
      >
        {loading ? "Please wait…" : "Create account"}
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
        Already have an account?{" "}
        <button
          type="button"
          onClick={onSwitch}
          className="text-orange-500 cursor-pointer hover:text-orange-700 active:text-black hover:underline font-medium"
        >
          Sign in
        </button>
      </p>
    </form>
  );
}
