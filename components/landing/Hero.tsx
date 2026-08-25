import Link from "next/link";
import {
  ArrowRight,
  HeartHandshake,
  Sparkles,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-50">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-orange-200/30 blur-3xl" />

        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-emerald-200/30 blur-3xl" />

        <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-100/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-16 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="mx-auto max-w-4xl text-center">

          {/* Small badge */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-sm font-medium text-orange-700">
            <Sparkles className="h-4 w-4" />

            Turning willingness into impact
          </div>

          {/* Main heading */}
          <h1 className="text-5xl font-bold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
            Small Changes
            <span className="block text-orange-500">
              Create Big Difference.
            </span>
          </h1>

          {/* Supporting statement */}
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
            The platform for people who really want to help.
            Connect needs with people, resources, and organizations
            that can make a difference.
          </p>

          {/* CTA */}
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/register?role=volunteer">
              <Button className="w-full px-7 py-3.5 sm:w-auto">
                <HeartHandshake className="h-5 w-5" />

                Join as Volunteer

                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>

            <Link href="/register?role=ngo">
              <Button
                variant="secondary"
                className="w-full px-7 py-3.5 sm:w-auto"
              >
                <Users className="h-5 w-5" />

                Register NGO
              </Button>
            </Link>
          </div>
        </div>

        {/* Product flow */}
        <div className="mx-auto mt-20 max-w-5xl">
          <div className="mb-5 text-center text-sm font-semibold uppercase tracking-widest text-slate-400">
            How DeshBhakt works
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/5 sm:p-7">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              <FlowItem
                number="01"
                title="Need"
                description="A need is raised"
              />

              <FlowItem
                number="02"
                title="Understand"
                description="AI structures it"
              />

              <FlowItem
                number="03"
                title="Match"
                description="Best matches found"
              />

              <FlowItem
                number="04"
                title="Connect"
                description="People connect"
              />

              <FlowItem
                number="05"
                title="Collaborate"
                description="Work together"
              />

              <FlowItem
                number="06"
                title="Impact"
                description="Contribution measured"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface FlowItemProps {
  number: string;
  title: string;
  description: string;
}

function FlowItem({
  number,
  title,
  description,
}: FlowItemProps) {
  return (
    <div className="relative rounded-2xl border border-slate-100 bg-slate-50 p-4 text-center">
      <div className="mx-auto mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
        {number}
      </div>

      <h3 className="font-semibold text-slate-900">
        {title}
      </h3>

      <p className="mt-1 text-xs leading-5 text-slate-500">
        {description}
      </p>
    </div>
  );
}