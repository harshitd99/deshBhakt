import {
  BrainCircuit,
  Check,
  MapPin,
  Sparkles,
  UserRound,
} from "lucide-react";

const reasons = [
  "3/3 required skills",
  "Available at the required time",
  "2.1 km away",
  "Relevant cause interest",
];

export function AIMatching() {
  return (
    <section className="overflow-hidden bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">

          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-sm font-medium text-orange-700">
              <Sparkles className="h-4 w-4" />
              AI-powered understanding
            </div>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Describe the problem.
              <span className="block text-orange-500">
                DeshBhakt finds the connection.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
              NGOs don&apos;t need to learn complicated forms or search through
              endless profiles. They can describe what they need naturally,
              while DeshBhakt structures the requirement and identifies
              relevant matches.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Natural-language requirement analysis",
                "Structured requirement extraction",
                "Explainable deterministic matching",
                "Human-readable match reasons",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3"
                >
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <Check className="h-4 w-4" />
                  </div>

                  <span className="text-sm font-medium text-slate-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right demo card */}
          <div className="relative">
            <div className="absolute -inset-6 rounded-[2rem] bg-orange-100/50 blur-3xl" />

            <div className="relative rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl shadow-slate-900/10 sm:p-7">

              {/* Requirement */}
              <div className="rounded-2xl bg-slate-50 p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-950">
                  <BrainCircuit className="h-5 w-5 text-orange-500" />
                  AI Requirement Analysis
                </div>

                <p className="mt-4 text-sm leading-6 text-slate-600">
                  Need 10 volunteers for a food distribution drive for
                  500 families in Roorkee this Sunday from 9 AM to 2 PM.
                </p>
              </div>

              {/* Match */}
              <div className="mt-5 rounded-2xl border border-orange-200 bg-orange-50/60 p-5">

                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-sm">
                      <UserRound className="h-5 w-5 text-slate-700" />
                    </div>

                    <div>
                      <p className="font-semibold text-slate-950">
                        Rahul Sharma
                      </p>

                      <p className="text-sm text-slate-500">
                        Community Volunteer
                      </p>
                    </div>
                  </div>

                  <div className="rounded-full bg-emerald-100 px-3 py-1.5 text-sm font-bold text-emerald-700">
                    95% Match
                  </div>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {reasons.map((reason) => (
                    <div
                      key={reason}
                      className="flex items-center gap-2 text-xs font-medium text-slate-700"
                    >
                      <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                      {reason}
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-orange-200 pt-4 text-xs text-slate-500">
                  <MapPin className="h-4 w-4" />
                  Roorkee
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}