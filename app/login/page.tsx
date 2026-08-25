"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { loginWithEmail } from "@/lib/firebase/auth";
import { getUserDocument } from "@/lib/firebase/firestore";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    console.log("1. LOGIN FORM SUBMITTED");

    setError("");

    if (!email.trim()) {
      console.log("2. Email missing");
      setError("Please enter your email.");
      return;
    }

    if (!password) {
      console.log("2. Password missing");
      setError("Please enter your password.");
      return;
    }

    try {
      setLoading(true);

      console.log("3. Attempting Firebase login...");
      console.log("Email:", email.trim());

      const user = await loginWithEmail(
        email.trim(),
        password,
      );

      console.log("4. Firebase login successful");
      console.log("UID:", user.uid);

      console.log("5. Fetching Firestore profile...");

      const profile = await getUserDocument(user.uid);

      console.log("6. Firestore profile:", profile);

      if (!profile) {
        setError(
          "Your account exists, but your DeshBhakt profile was not found.",
        );
        return;
      }

      console.log("7. User role:", profile.role);

      if (profile.role === "volunteer") {
        console.log(
          "8. Redirecting to volunteer dashboard",
        );

        router.push("/volunteer/dashboard");

        return;
      }

      if (profile.role === "ngo") {
        console.log(
          "8. Redirecting to NGO dashboard",
        );

        router.push("/ngo/dashboard");

        return;
      }

      if (profile.role === "admin") {
        console.log(
          "8. Redirecting to admin dashboard",
        );

        router.push("/admin/dashboard");

        return;
      }

      setError("Your account has an invalid role.");
    } catch (error) {
      console.error("LOGIN ERROR:", error);

      if (error instanceof Error) {
        console.error(
          "Error message:",
          error.message,
        );
      }

      if (
        error instanceof Error &&
        (
          error.message.includes(
            "auth/invalid-credential",
          ) ||
          error.message.includes(
            "auth/wrong-password",
          ) ||
          error.message.includes(
            "auth/user-not-found",
          )
        )
      ) {
        setError("Invalid email or password.");
      } else {
        setError(
          error instanceof Error
            ? error.message
            : "Unable to sign in. Please try again.",
        );
      }
    } finally {
      console.log("9. Login process finished");

      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16">
      <div className="mx-auto max-w-md">
        {/* Header */}
        <div className="mb-8 text-center">
          <p className="mb-2 text-sm font-semibold text-orange-600">
            🇮🇳 DeshBhakt
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Welcome back
          </h1>

          <p className="mt-2 text-sm text-slate-600">
            Continue making small changes that create
            big difference.
          </p>
        </div>

        {/* Login Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Email
              </label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
                placeholder="rahul@example.com"
                autoComplete="email"
                disabled={loading}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Password
              </label>

              <input
                id="password"
                type="password"
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
                placeholder="••••••••"
                autoComplete="current-password"
                disabled={loading}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              />
            </div>

            {/* Error */}
            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-slate-900 px-4 py-3 font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Signing in..."
                : "Sign In"}
            </button>
          </form>

          {/* Register Link */}
          <div className="mt-6 text-center">
            <p className="text-sm text-slate-600">
              Don't have an account?{" "}
              <a
                href="/register"
                className="font-semibold text-orange-600 hover:text-orange-700"
              >
                Create one
              </a>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}