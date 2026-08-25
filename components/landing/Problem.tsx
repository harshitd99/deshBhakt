import {
  Search,
  PackageOpen,
  UsersRound,
  Network,
} from "lucide-react";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";

const problems = [
  {
    icon: UsersRound,
    title: "Volunteers struggle to find where they are needed",
    description:
      "People may be willing to contribute but have no easy way to discover relevant opportunities.",
  },
  {
    icon: PackageOpen,
    title: "Useful resources remain disconnected",
    description:
      "One organization may need resources that another organization already has available.",
  },
  {
    icon: Search,
    title: "NGOs struggle to discover the right support",
    description:
      "Finding volunteers, expertise, equipment, and resources can become a fragmented process.",
  },
  {
    icon: Network,
    title: "Organizations work in isolation",
    description:
      "NGOs with similar goals can remain disconnected even when collaboration could multiply their impact.",
  },
];

export function Problem() {
  return (
    <section
      id="about"
      className="bg-white py-20 lg:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow="The problem"
          title="Good intentions are everywhere. Finding where they matter is harder."
          description="DeshBhakt brings volunteers, NGOs, resources and organizations into one connected ecosystem."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {problems.map((problem) => {
            const Icon = problem.icon;

            return (
              <Card
                key={problem.title}
                className="p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="mt-5 text-lg font-semibold text-slate-950">
                  {problem.title}
                </h3>

                <p className="mt-2 leading-7 text-slate-600">
                  {problem.description}
                </p>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}