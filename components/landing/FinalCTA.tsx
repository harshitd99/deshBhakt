import Link from "next/link";
import { ArrowRight, HeartHandshake } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function FinalCTA() {
  return (
    <section className="bg-white px-6 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-slate-950 px-6 py-14 text-center shadow-2xl sm:px-12 lg:py-20">

        <div className="mx-auto max-w-3xl">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500 text-2xl shadow-lg">
            🇮🇳
          </div>

            <h2 className="mt-7 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              You want to help.
              <span className="block text-orange-400">
                Let&apos;s connect that intention to impact.
              </span>
            </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-300">
            Join a growing network of people and organizations working
            together to turn small actions into measurable change.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/register?role=volunteer">
              <Button className="w-full px-7 sm:w-auto">
                <HeartHandshake className="h-5 w-5" />
                Join as Volunteer
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>

            <Link href="/register?role=ngo">
              <Button
                variant="secondary"
                className="w-full border-white/20 bg-white/10 text-white hover:bg-white/15 sm:w-auto"
              >
                Register your NGO
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}