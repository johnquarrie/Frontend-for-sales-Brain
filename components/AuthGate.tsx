"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    hcaptcha?: {
      render: (container: string | HTMLElement, options: any) => string;
      reset: (widgetId?: string) => void;
    };
  }
}

const siteKey = process.env.NEXT_PUBLIC_HCAPTCHA_SITEKEY || "";

export default function AuthGate({ children }: { children: React.ReactNode }) {
  const [password, setPassword] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [authorized, setAuthorized] = useState(false);
  const [scriptReady, setScriptReady] = useState(false);
  const [captchaId, setCaptchaId] = useState<number | null>(null);
  const captchaRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("dashboardAccess");
    if (stored === "true") {
      setAuthorized(true);
    }
  }, []);

  useEffect(() => {
    if (!scriptReady || captchaId || !captchaRef.current) {
      return;
    }

    if (!siteKey) {
      setError("HCAPTCHA site key is not configured. Set NEXT_PUBLIC_HCAPTCHA_SITEKEY.");
      return;
    }

    const id = window.hcaptcha?.render(captchaRef.current, {
      sitekey: siteKey,
      callback: (value: string) => {
        setToken(value);
        setError(null);
      },
      "expired-callback": () => {
        setToken(null);
      },
      "error-callback": () => {
        setError("HCaptcha failed to load. Please refresh the page.");
      },
    });

    if (typeof id === "number") {
      setCaptchaId(id);
    }
  }, [scriptReady, captchaId]);

  const resetCaptcha = () => {
    if (captchaId && window.hcaptcha) {
      window.hcaptcha.reset(captchaId);
      setToken(null);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!password.trim()) {
      setError("Enter the dashboard password.");
      return;
    }

    if (!token) {
      setError("Complete the hCaptcha challenge before submitting.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/auth", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ password, token }),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data?.message || "Unable to validate credentials.");
        resetCaptcha();
        setLoading(false);
        return;
      }

      localStorage.setItem("dashboardAccess", "true");
      setAuthorized(true);
    } catch (err) {
      setError("Authentication failed. Please try again.");
      resetCaptcha();
    } finally {
      setLoading(false);
    }
  };

  if (authorized) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-[#0D0F14] text-white flex items-center justify-center p-4">
      <Script
        src="https://hcaptcha.com/1/api.js"
        onLoad={() => setScriptReady(true)}
        strategy="afterInteractive"
      />

      <div className="w-full max-w-md rounded-3xl border border-slate-700 bg-slate-950/95 p-8 shadow-xl shadow-black/40">
        <h1 className="text-3xl font-bold mb-2" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
          Protected Dashboard
        </h1>
        <p className="text-sm text-slate-400 mb-6">
          Enter the password and complete the hCaptcha challenge to access the dashboard.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <label className="block text-sm font-medium text-slate-300">
            Dashboard Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-slate-500"
              placeholder="Enter password"
              autoComplete="current-password"
            />
          </label>

          <div ref={captchaRef} className="h-captcha" />

          {error ? (
            <div className="rounded-2xl border border-rose-500/40 bg-rose-500/10 p-3 text-sm text-rose-200">
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-violet-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Validating..." : "Unlock Dashboard"}
          </button>

          {siteKey ? null : (
            <div className="text-xs text-slate-500">
              Missing <code>NEXT_PUBLIC_HCAPTCHA_SITEKEY</code>. Add it to your environment variables.
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
