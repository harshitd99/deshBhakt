import { PageShell } from "@/components/layout/PageShell";

import { Hero } from "@/components/landing/Hero";
import { Problem } from "@/components/landing/Problem";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { AIMatching } from "@/components/landing/AIMatching";
import { Collaboration } from "@/components/landing/Collaboration";
import { Impact } from "@/components/landing/Impact";
import { FinalCTA } from "@/components/landing/FinalCTA";

export default function Home() {
  return (
    <PageShell>
      <Hero />
      <Problem />
      <HowItWorks />
      <AIMatching />
      <Collaboration />
      <Impact />
      <FinalCTA />
    </PageShell>
  );
}