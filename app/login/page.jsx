/*Login Page Combine from components auth*/
"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Lottie } from "lottie-react";
import { RiCheckLine } from "react-icons/ri";
import SignInForm from "../../components/auth/SignInForm";
import SignUpForm from "../../components/auth/SignUpForm";
import deliveryAnimation from "@/public/animations/delivery.json"

const COPY = {
  signin: {
    headline: "Your garage, your parts, one scan away.",
    perks: [
      "Save your vehicles for instant fitment",
      "Track every order in one place",
      "Reorder any part with a QR scan",
    ],
    title: "Welcome back",
    sub: "Sign in to track orders and save vehicles.",
  },
  signup: {
    headline: "Join in seconds. Get the right part first time.",
    perks: [
      "Save vehicles and addresses once",
      "Faster checkout on every order",
      "Print and scan QR labels for your stock",
    ],
    title: "Create your account",
    sub: "It takes less than a minute.",
  },
};

export default function LoginPage() {
  const [mode, setMode] = useState("signin");
  const rootRef = useRef(null);
  const isSignup = mode === "signup";
  const copy = COPY[mode];

  // Play the entrance animation every time the mode changes
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".left-anim",
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: "power3.out" }
      );
      gsap.fromTo(
        ".anim-in",
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.06, ease: "power3.out" }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [mode]);

  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight") setMode("signup");
    if (e.key === "ArrowLeft") setMode("signin");
  };

  return (
    <div ref={rootRef} className="min-h-screen grid md:grid-cols-5">
      {/* Left Panel */}
      <div className="hidden md:flex md:col-span-2 bg-[#0f172a] text-white p-12 flex-col justify-between">
        <div>
          <div className="lg:col-span-4">
            <img
              src="/images/thatsshakes_express_logo_real.png"
              alt="THATSSHAKES EXPRESS"
              className="h-30 w-auto mb-5 object-contain"
            />
          </div>

          <h2 className="left-anim text-4xl font-bold leading-tight mb-6">
            {copy.headline}
          </h2>

          <ul className="space-y-3 text-gray-300">
            {copy.perks.map((perk) => (
              <li key={perk} className="left-anim flex items-center gap-2">
                <RiCheckLine className="text-orange-500 w-5 h-5 shrink-0" />
                {perk}
              </li>
            ))}
          </ul>
        </div>

        <p className="text-xs text-gray-400">
          © {new Date().getFullYear()} THATSSHAKES EXPRESS
        </p>
      </div>

      {/* Right Panel */}
      <div className="relative overflow-hidden md:col-span-3 flex items-center justify-center p-6 md:p-12 bg-gradient-to-br from-orange-200 via-white to-orange-200">

        {/* Animation fills the whole right panel, behind everything */}
        <div
          className="absolute inset-0 z-0 flex items-center justify-center opacity-40 pointer-events-none"
          aria-hidden="true"
        >
          {/* scale-125 zooms it so it covers the edges; change to scale-100 for no zoom */}
          <div className="w-full h-full scale-125">
            <Lottie
              src={deliveryAnimation}
              autoplay
              loop
              style={{ width: "100%", height: "100%" }}
            />
          </div>
        </div>

        {/* Form sits on top of the animation */}
        <div className="relative z-10 w-full max-w-md rounded-2xl bg-white/80 backdrop-blur-sm p-6 md:p-8 shadow-lg">
          <div className="anim-in mb-8">
            <h1 className="text-2xl font-bold text-gray-900">{copy.title}</h1>
            <p className="text-gray-500 text-sm mt-1">{copy.sub}</p>
          </div>

          {/* Tabs with sliding pill */}
          <div
            role="tablist"
            aria-label="Account access"
            onKeyDown={handleKeyDown}
            className="relative flex bg-gray-100 rounded-lg p-1 mb-6"
          >
            <span
              aria-hidden
              className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-md bg-white shadow-sm transition-transform duration-300 ease-out ${
                isSignup ? "translate-x-full" : "translate-x-0"
              }`}
            />
            {[
              ["signin", "Sign in"],
              ["signup", "Create account/Sign up"],
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={mode === key}
                tabIndex={mode === key ? 0 : -1}
                onClick={() => setMode(key)}
                className={`relative z-10 flex-1 py-2 text-sm font-medium cursor-pointer transition-colors duration-300 ${
                  mode === key ? "text-gray-900" : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* The two separate forms plug in here */}
          {isSignup ? (
            <SignUpForm onSwitch={() => setMode("signin")} />
          ) : (
            <SignInForm onSwitch={() => setMode("signup")} />
          )}
        </div>
      </div>
    </div>
  );
}
