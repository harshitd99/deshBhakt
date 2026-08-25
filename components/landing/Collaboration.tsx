import {
  Building2,
  CheckCircle2,
  Package,
  Users,
  type LucideIcon,
} from "lucide-react";

export function Collaboration() {
  return (
    <section className="bg-slate-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">

          {/* Collaboration visual */}
          <div className="order-2 lg:order-1">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                    Collaboration
                  </p>

                  <h3 className="mt-1 text-xl font-bold text-slate-950">
                    Food Distribution Drive
                  </h3>
                </div>

                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                  Ready
                </span>
              </div>

              <div className="mt-7 grid gap-4 sm:grid-cols-3">
                <Metric
                  icon={Users}
                  value="10 / 10"
                  label="Volunteers"
                />

                <Metric
                  icon={Package}
                  value="100 / 100"
                  label="Food Kits"
                />

                <Metric
                  icon={Building2}
                  value="2"
                  label="Organizations"
                />
              </div>

              <div className="mt-6 rounded-2xl bg-slate-50 p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  </div>

                  <div>
                    <p className="font-semibold text-slate-950">
                      Everyone is connected
                    </p>

                    <p className="mt-0.5 text-sm text-slate-500">
                      The project is ready to begin.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Copy */}
          <div className="order-1 lg:order-2">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
              Collaboration
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Impact grows when
              <span className="block text-orange-500">
                people work together.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
              DeshBhakt doesn&apos;t stop at finding a volunteer. NGOs can
              collaborate with other organizations to combine people,
              resources and capabilities around the same project.
            </p>

            <div className="mt-8 space-y-4">
              <Feature
                title="Volunteer coordination"
                description="Bring the right people together around a specific project."
              />

              <Feature
                title="Resource sharing"
                description="Connect organizations that have resources with organizations that need them."
              />

              <Feature
                title="Project completion"
                description="Track the project from accepted support to completed impact."
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

interface MetricProps {
  icon: LucideIcon;
  value: string;
  label: string;
}

function Metric({
  icon: Icon,
  value,
  label,
}: MetricProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <Icon className="h-5 w-5 text-orange-500" />

      <p className="mt-4 text-xl font-bold text-slate-950">
        {value}
      </p>

      <p className="mt-1 text-xs text-slate-500">
        {label}
      </p>
    </div>
  );
}

interface FeatureProps {
  title: string;
  description: string;
}

function Feature({
  title,
  description,
}: FeatureProps) {
  return (
    <div className="flex gap-4">
      <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-orange-500" />

      <div>
        <h3 className="font-semibold text-slate-950">
          {title}
        </h3>

        <p className="mt-1 text-sm leading-6 text-slate-600">
          {description}
        </p>
      </div>
    </div>
  );
}