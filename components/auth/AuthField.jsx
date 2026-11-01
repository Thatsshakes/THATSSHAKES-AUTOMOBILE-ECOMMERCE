"use client";

import { useState } from "react";
import { RiLockLine, RiEyeLine, RiEyeOffLine } from "react-icons/ri";

export function AuthField({
  label,
  icon: Icon,
  type = "text",
  value,
  onChange,
  placeholder,
  autoComplete,
  right,
}) {
  return (
    <div className="anim-in">
      <label className="block text-sm font-medium text-gray-700 mb-1.5">
        {label}
      </label>
      <div className="relative">
        <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type={type}
          required
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className="w-full pl-10 pr-11 py-3 border border-gray-300 rounded-lg text-sm bg-white/80 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition"
        />
        {right}
      </div>
    </div>
  );
}

// Password box with its own show/hide eye
export function PasswordField({ label = "Password", ...props }) {
  const [show, setShow] = useState(false);
  return (
    <AuthField
      label={label}
      icon={RiLockLine}
      type={show ? "text" : "password"}
      {...props}
      right={
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          aria-label={show ? "Hide password" : "Show password"}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 cursor-pointer"
        >
          {show ? <RiEyeOffLine className="w-5 h-5" /> : <RiEyeLine className="w-5 h-5" />}
        </button>
      }
    />
  );
}
