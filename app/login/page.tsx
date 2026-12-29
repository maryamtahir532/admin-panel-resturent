"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Crown, Eye, EyeOff, Lock, User } from "lucide-react";

const DEMO_EMAIL = "admin@royalbites.com";
const DEMO_PASSWORD = "admin123";

const inputBox =
  "flex items-center gap-3 rounded-lg border border-gray-200 px-4 focus-within:border-[#F2B832] focus-within:ring-2 focus-within:ring-[#F2B832]/30";
const input = "w-full bg-transparent py-3 text-sm text-gray-900 outline-none";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("rb-email");
    if (saved) {
      setEmail(saved);
      setRemember(true);
    }
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setNotice("");

    if (email.trim().toLowerCase() !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
      setError("Email or password is incorrect.");
      return;
    }

    if (remember) localStorage.setItem("rb-email", email.trim());
    else localStorage.removeItem("rb-email");

    sessionStorage.setItem("rb-auth", "true");
    setLoading(true);
    router.push("/admin/dashboard");
  };

  return (
    <main className="grid min-h-screen bg-white md:grid-cols-2">
      <section
        className="hidden flex-col bg-black bg-cover bg-bottom p-12 text-white md:flex"
        style={{ backgroundImage: "linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.25)), url('https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?fm=jpg&q=70&w=1200&auto=format&fit=crop')" }}
      >
        <div className="flex flex-col items-center">
          <Crown className="h-14 w-14 text-[#F2B832]" />
          <h2 className="mt-2 font-serif text-4xl font-bold">Royal Bites</h2>
          <p className="text-sm text-[#F2B832]">Restaurant &amp; Lounge</p>
        </div>
        <h1 className="mt-12 max-w-sm text-3xl font-bold leading-snug">
          Manage Your Restaurant Business with Ease
        </h1>
        <p className="mt-4 text-sm text-gray-200">Powerful Dashboard. Complete Control.</p>
      </section>

      <section className="flex items-center justify-center px-6 py-10">
        <div className="w-full max-w-sm">
          <h2 className="text-center text-2xl font-bold text-gray-900">Admin Login</h2>
          <p className="mt-2 text-center text-sm text-gray-500">
            Welcome Back! Please login to continue
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <label className={inputBox}>
              <User className="h-5 w-5 text-gray-500" />
              <input
                type="email"
                required
                autoComplete="email"
                aria-label="Email Address"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={input}
              />
            </label>

            <div className={inputBox}>
              <Lock className="h-5 w-5 text-gray-500" />
              <input
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                aria-label="Password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={input}
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5 text-gray-500" />
                ) : (
                  <Eye className="h-5 w-5 text-gray-500" />
                )}
              </button>
            </div>

            <div className="flex items-center justify-between text-sm text-gray-700">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 accent-[#F2B832]"
                />
                Remember Me
              </label>
              <button
                type="button"
                onClick={() => setNotice("Password reset is not available in this demo.")}
                className="hover:underline"
              >
                Forgot Password?
              </button>
            </div>

            {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
            {notice && <p role="status" className="text-sm text-gray-600">{notice}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#F2B832] py-3 font-semibold text-gray-900 hover:bg-[#e0a81f] disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="my-6 flex items-center gap-3 text-sm text-gray-500">
            <span className="h-px flex-1 bg-gray-200" />
            or continue with
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            {["Google", "Facebook"].map((provider) => (
              <button
                key={provider}
                type="button"
                onClick={() => setNotice(`${provider} login needs a backend.`)}
                className="rounded-lg border border-gray-200 py-2.5 text-sm font-semibold text-gray-900 hover:bg-gray-50"
              >
                {provider}
              </button>
            ))}
          </div>

          <p className="mt-10 text-center text-xs text-gray-500">
            © 2026 Royal Bites. All rights reserved.
          </p>
        </div>
      </section>
    </main>
  );
}