import {
  Clock3,
  HandHeart,
  Leaf,
  Users,
} from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "127",
    label: "Volunteers Connected",
  },
  {
    icon: HandHeart,
    value: "34",
    label: "NGOs Connected",
  },
  {
    icon: Clock3,
    value: "1,240",
    label: "Volunteer Hours",
  },
  {
    icon: Leaf,
    value: "8",
    label: "SDGs Supported",
  },
];

export function Impact() {
  return (
    <section
      id="impact"
      className="bg-slate-950 py-20 text-white lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-orange-400">
            Impact
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Every contribution counts.
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-300">
            DeshBhakt turns individual contributions into measurable
            collective impact.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <Icon className="h-6 w-6 text-orange-400" />

                <p className="mt-6 text-3xl font-bold">
                  {stat.value}
                </p>

                <p className="mt-2 text-sm text-slate-300">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}