"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";

import { registerSchema } from "@/lib/validations/auth";

import {
  registerWithEmail,
} from "@/lib/firebase/auth";

import {
  createUserDocument,
} from "@/lib/firebase/firestore";

type Role = "volunteer" | "ngo";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role | "">("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    setError("");

    const result = registerSchema.safeParse({
      name,
      email,
      password,
      role,
    });

    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Invalid form data");
      return;
    }

    try {
      setLoading(true);

          const user = await registerWithEmail(
            result.data.email,
            result.data.password,
          );
          
          await createUserDocument(user.uid, {
            name: result.data.name,
            email: result.data.email,
            role: result.data.role,
          });

      if (result.data.role === "volunteer") {
        router.push("/volunteer/dashboard");
      } else {
        router.push("/ngo/dashboard");
      }
    } catch (error) {
      console.error("Registration error:", error);

      if (
        error instanceof Error &&
        error.message.includes("auth/email-already-in-use")
      ) {
        setError("An account with this email already exists.");
      } else {
        setError("Unable to create your account. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16">
      <div className="mx-auto max-w-md">
        <div className="mb-8 text-center">
          <p className="mb-2 text-sm font-semibold text-orange-600">
            🇮🇳 DeshBhakt
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Create your account
          </h1>

          <p className="mt-2 text-sm text-slate-600">
            Join a community where small actions create big difference.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Full name
              </label>

              <input
                id="name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Rahul Sharma"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                disabled={loading}
              />
            </div>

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
                onChange={(event) => setEmail(event.target.value)}
                placeholder="rahul@example.com"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                disabled={loading}
              />
            </div>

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
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                disabled={loading}
              />
            </div>

            <div>
              <p className="mb-3 text-sm font-medium text-slate-700">
                I want to join as
              </p>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole("volunteer")}
                  disabled={loading}
                  className={`rounded-xl border px-4 py-4 text-sm font-semibold transition ${
                    role === "volunteer"
                      ? "border-orange-500 bg-orange-50 text-orange-700"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                  }`}
                >
                  Volunteer
                </button>

                <button
                  type="button"
                  onClick={() => setRole("ngo")}
                  disabled={loading}
                  className={`rounded-xl border px-4 py-4 text-sm font-semibold transition ${
                    role === "ngo"
                      ? "border-orange-500 bg-orange-50 text-orange-700"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                  }`}
                >
                  NGO
                </button>
              </div>
            </div>

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-slate-900 px-4 py-3 font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}