import { Phone } from "lucide-react";

import catering from "@/assets/hi-chai-catering-cups.webp.asset.json";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export const description =
  "Hot, fresh chai in bulk for office meetings, birthdays and family gatherings in Charlottetown, packed in insulated containers. Call 902-812-0005.";

export const pageTitle = "Chai Catering — Hi Chai Charlottetown";

const steps = [
  { title: "Call us", text: "Tell us the date, the time and how many people you're serving." },
  { title: "We brew it fresh", text: "Your chai is made to order and packed in insulated containers." },
  { title: "Pour and enjoy", text: "Pick it up or ask about delivery. It stays hot and ready to serve." },
];

const occasions = ["Office meetings", "Birthday parties", "Family gatherings", "Special events"];

export default function CateringPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <p className="font-script text-2xl text-primary">Catering</p>
          <h1 className="mt-2 text-5xl font-extrabold sm:text-6xl">
            Chai for a <span className="text-copper">crowd</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Less hassle, more chai. We prepare it fresh in bulk and keep it hot, so all you have to do
            is pour.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {occasions.map((o) => (
              <li key={o} className="rounded-full border border-border px-4 py-1.5 text-sm">
                {o}
              </li>
            ))}
          </ul>
          <Button asChild size="lg" className="mt-8 h-12 rounded-full px-6 text-base font-semibold shadow-glow">
            <a href={site.phoneHref}>
              <Phone /> Call {site.phoneDisplay}
            </a>
          </Button>
        </div>
        <img
          src={catering.url}
          alt="A catering table with hot chai, cups and samosas"
          width={1400}
          height={933}
          fetchPriority="high"
          className="aspect-[3/2] w-full rounded-3xl object-cover"
        />
      </div>

      <h2 className="mt-20 text-4xl font-extrabold">How it works</h2>
      <ol className="mt-8 grid gap-4 md:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.title} className="rounded-3xl border border-border bg-card p-6">
            <span className="font-script text-4xl text-primary">{i + 1}</span>
            <h3 className="mt-2 text-xl font-bold">{s.title}</h3>
            <p className="mt-2 text-muted-foreground">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
