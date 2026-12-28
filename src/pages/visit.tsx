import { Clock, Instagram, MapPin, Phone } from "lucide-react";

import { CtaButtons } from "@/components/cta-buttons";
import { site } from "@/lib/site";

export const description =
  "Visit Hi Chai at 47A Beach Grove Rd, Charlottetown, PE. Open every day from 12 pm to 8 pm. Call 902-812-0005 for pickup, takeout, delivery or catering.";

export const pageTitle = "Visit Us — Hi Chai Charlottetown";

export default function VisitPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20">
      <p className="font-script text-2xl text-primary">Come say hi</p>
      <h1 className="mt-2 text-5xl font-extrabold sm:text-6xl">
        Visit <span className="text-copper">Hi Chai</span>
      </h1>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <div className="rounded-3xl border border-border bg-card p-6">
            <h2 className="flex items-center gap-2 text-xl font-bold">
              <MapPin className="size-5 text-primary" /> Address
            </h2>
            <p className="mt-2 text-lg text-muted-foreground">
              {site.addressLine}
              <br />
              {site.cityLine}
            </p>
          </div>
          <div className="rounded-3xl border border-border bg-card p-6">
            <h2 className="flex items-center gap-2 text-xl font-bold">
              <Clock className="size-5 text-primary" /> Hours
            </h2>
            <p className="mt-2 text-lg text-muted-foreground">
              {site.hoursDays}: {site.hours}
            </p>
          </div>
          <div className="rounded-3xl border border-border bg-card p-6">
            <h2 className="flex items-center gap-2 text-xl font-bold">
              <Phone className="size-5 text-primary" /> Phone
            </h2>
            <a href={site.phoneHref} className="mt-2 block text-lg text-muted-foreground hover:text-foreground">
              {site.phoneDisplay}
            </a>
            <p className="mt-3 text-sm text-muted-foreground">{site.services.join(" · ")}</p>
          </div>
          <CtaButtons />
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
          >
            <Instagram className="size-5 text-primary" /> {site.instagramHandle}
          </a>
        </div>
        <iframe
          title="Map showing Hi Chai at 47A Beach Grove Rd, Charlottetown"
          src={site.mapEmbedUrl}
          loading="lazy"
          className="h-96 w-full rounded-3xl border border-border md:h-full md:min-h-[32rem]"
        />
      </div>
    </div>
  );
}
