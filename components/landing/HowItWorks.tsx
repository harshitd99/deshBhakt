import {
  BrainCircuit,
  CheckCircle2,
  Handshake,
//   HeartHandshake,
  Search,
  Sparkles,
  Users,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Raise a Need",
    description:
      "An NGO describes what it needs in simple, natural language.",
  },
  {
    number: "02",
    icon: BrainCircuit,
    title: "Understand",
    description:
      "DeshBhakt's AI turns the requirement into structured, actionable information.",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Find the Right Match",
    description:
      "Volunteers and organizations are ranked using skills, location, availability and interests.",
  },
  {
    number: "04",
    icon: Handshake,
    title: "Connect",
    description:
      "The right people and organizations are connected around the same need.",
  },
  {
    number: "05",
    icon: Users,
    title: "Collaborate",
    description:
      "Volunteers and organizations work together to complete the project.",
  },
  {
    number: "06",
    icon: CheckCircle2,
    title: "Measure Impact",
    description:
      "Contributions, people helped, resources and volunteer hours become measurable impact.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-slate-50 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
            How it works
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            From a simple need to measurable impact.
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            DeshBhakt connects every step of the journey instead of
            leaving NGOs, volunteers and resources scattered across
            disconnected systems.
          </p>
        </div>

        {/* Steps */}
        <div className="relative mt-14">

          {/* Desktop connecting line */}
          <div className="absolute left-[8.33%] right-[8.33%] top-12 hidden h-px bg-slate-200 lg:block" />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-950 text-white">
                      <Icon className="h-5 w-5" />
                    </div>

                    <span className="text-sm font-bold text-slate-300">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-semibold text-slate-950">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}