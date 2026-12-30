"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

const labelClass = "mb-2 block text-sm font-medium text-slate-700";
const inputClass =
  "w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

export default function Register() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { data: session } = authClient.useSession();

useEffect(() => {
  if (session) router.replace("/");
}, [session, router]);

  async function handleRegister(e) {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const { error } = await authClient.signUp.email({ name, email, password });

    if (error) {
      alert(error.message);
      return;
    }

    alert("Registration successful!");
    router.replace("/");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-800">Create Account</h1>
          <p className="mt-2 text-sm text-slate-500">Register to get started</p>
        </div>

        <form onSubmit={handleRegister} className="flex flex-col gap-4">
          <div>
            <label htmlFor="name" className={labelClass}>Full Name</label>
            <input id="name" type="text" placeholder="Enter your full name" value={name}
              onChange={(e) => setName(e.target.value)} required className={inputClass} />
          </div>

          <div>
            <label htmlFor="email" className={labelClass}>Email Address</label>
            <input id="email" type="email" placeholder="Enter your email" value={email}
              onChange={(e) => setEmail(e.target.value)} required className={inputClass} />
          </div>

          <div>
            <label htmlFor="password" className={labelClass}>Password</label>
            <input id="password" type={showPassword ? "text" : "password"} placeholder="Create a password"
              value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8}
              className={inputClass} />
          </div>

          <div>
            <label htmlFor="confirmPassword" className={labelClass}>Confirm Password</label>
            <input id="confirmPassword" type={showPassword ? "text" : "password"} placeholder="Confirm your password"
              value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required minLength={8}
              className={inputClass} />
          </div>

          <label className="flex items-center gap-2 text-sm text-slate-600">
            <input type="checkbox" checked={showPassword}
              onChange={() => setShowPassword(!showPassword)} className="accent-blue-600" />
            Show Password
          </label>

          <button type="submit"
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 active:scale-[0.98]">
            Register
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Already have an account?{" "}
          <Link href="/login" replace className="font-semibold text-blue-600 hover:text-blue-700">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}