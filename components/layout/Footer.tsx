import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link
              href="/"
              className="text-lg font-bold text-slate-950"
            >
              🇮🇳 DeshBhakt
            </Link>

            <p className="mt-1 text-sm text-slate-500">
              Small Changes Create Big Difference.
            </p>
          </div>

          <p className="text-sm text-slate-500">
            Need → Understand → Match → Connect → Impact
          </p>
        </div>
      </div>
    </footer>
  );
}