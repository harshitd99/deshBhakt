"use client";

import {
  Bell,
  Home,
  LogOut,
  Menu,
  UserRound,
  X,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

interface DashboardShellProps {
  children: React.ReactNode;
  role: "volunteer" | "ngo" | "admin";
}

const navigation = {
  volunteer: [
    {
      label: "Dashboard",
      href: "/volunteer/dashboard",
      icon: Home,
    },
    {
      label: "Profile",
      href: "/volunteer/profile",
      icon: UserRound,
    },
    {
      label: "Notifications",
      href: "/volunteer/notifications",
      icon: Bell,
    },
  ],

  ngo: [
    {
      label: "Dashboard",
      href: "/ngo/dashboard",
      icon: Home,
    },
    {
      label: "Profile",
      href: "/ngo/profile",
      icon: UserRound,
    },
    {
      label: "Notifications",
      href: "/ngo/notifications",
      icon: Bell,
    },
  ],

  admin: [
    {
      label: "Dashboard",
      href: "/admin/dashboard",
      icon: Home,
    },
    {
      label: "Verification",
      href: "/admin/verification",
      icon: UserRound,
    },
  ],
};

export function DashboardShell({
  children,
  role,
}: DashboardShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = navigation[role];

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-slate-200 bg-white lg:block">

        <div className="flex h-16 items-center border-b border-slate-200 px-6">
          <Link
            href="/"
            className="flex items-center gap-3"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500">
              🇮🇳
            </div>

            <span className="font-bold text-slate-950">
              DeshBhakt
            </span>
          </Link>
        </div>

        <nav className="space-y-1 p-4">
          {links.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950"
              >
                <Icon className="h-5 w-5" />

                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 border-t border-slate-200 p-4">
          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100"
          >
            <LogOut className="h-5 w-5" />

            Logout
          </button>
        </div>
      </aside>

      {/* Mobile header */}
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 lg:hidden">
        <Link
          href="/"
          className="flex items-center gap-2"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500">
            🇮🇳
          </div>

          <span className="font-bold text-slate-950">
            DeshBhakt
          </span>
        </Link>

        <button
          type="button"
          onClick={() =>
            setMobileOpen((current) => !current)
          }
          className="rounded-lg p-2 hover:bg-slate-100"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </header>

      {/* Mobile navigation */}
      {mobileOpen && (
        <div className="border-b border-slate-200 bg-white p-4 lg:hidden">
          <nav className="space-y-1">
            {links.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 hover:bg-slate-100"
                >
                  <Icon className="h-5 w-5" />

                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}

      {/* Main content */}
      <div className="lg:pl-64">
        <main className="min-h-[calc(100vh-4rem)] p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}