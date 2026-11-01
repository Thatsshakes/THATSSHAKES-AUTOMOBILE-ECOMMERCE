"use client";

import { useState } from "react";
import { RiMailLine, RiLockLine, RiUserLine, RiArrowRightLine } from "react-icons/ri";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ name, email, password });
    alert("Account created (connect to backend later)");
  };

  return (
    <div className="min-h-screen grid md:grid-cols-5">
      
      {/* Left Panel */}
      <div className="hidden md:flex md:col-span-2 bg-[#0f172a] text-white p-12 flex-col justify-between">
        <div>
          <img 
            src="/images/thatsshakes_express_logo_real.png" 
            alt="THATSSHAKES EXPRESS" 
            className="h-30 w-auto mb-5 object-contain"
          />

          <h2 className="text-4xl font-bold leading-tight mb-6">
            Your garage, your parts, <br /> one scan away.
          </h2>

          <ul className="space-y-3 text-gray-300">
            <li className="flex items-center gap-2">
              <span className="text-orange-500">✓</span>
              Save your vehicles for instant fitment
            </li>
            <li className="flex items-center gap-2">
              <span className="text-orange-500">✓</span>
              Track every order in one place
            </li>
            <li className="flex items-center gap-2">
              <span className="text-orange-500">✓</span>
              Reorder any part with a QR scan
            </li>
          </ul>
        </div>

        <p className="text-xs text-gray-400">© {new Date().getFullYear()} THATSSHAKES EXPRESS</p>
      </div>

      {/* Right Panel */}
      <div className="md:col-span-3 flex items-center justify-center p-6 md:p-12 bg-gradient-to-br from-orange-50 via-white to-orange-100">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Create account</h1>
            <p className="text-gray-500 text-sm mt-1">Sign up to track orders and save vehicles.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
              <div className="relative">
                <RiUserLine className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-orange-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
              <div className="relative">
                <RiMailLine className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-orange-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <RiLockLine className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-orange-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2 transition-colors"
            >
              Create account
              <RiArrowRightLine className="w-4 h-4" />
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{" "}
            <a href="/login" className="text-orange-500 hover:underline font-medium">
              Sign in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
