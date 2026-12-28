
import { Link } from "@/components/link";
import { ArrowRight, Clock, Instagram, MapPin, Phone, Star } from "lucide-react";

import catering from "@/assets/hi-chai-catering-cups.webp.asset.json";
import hero from "@/assets/hi-chai-hero-cups.webp.asset.json";
import { CtaButtons } from "@/components/cta-buttons";
import { Button } from "@/components/ui/button";
import { menuSections } from "@/lib/menu";
import { site } from "@/lib/site";

export const description =
  "Fresh chai, Madras coffee, samosas and waffle desserts at 47A Beach Grove Rd, Charlottetown. Open every day, 12 pm to 8 pm. Call 902-812-0005.";

// No og:image here, so hosting can supply the project's social preview.
export const pageTitle = "Hi Chai Charlottetown — Chai that Connects";

export default function Index() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-6 px-4 pt-10 pb-12 sm:px-6 md:grid-cols-2 md:py-20">
        <div>
          <p className="font-script text-2xl text-primary sm:text-3xl">{site.tagline}</p>
          <h1 className="mt-3 text-5xl leading-[1.02] font-extrabold sm:text-6xl lg:text-7xl">
            Charlottetown&apos;s favourite <span className="text-copper">Chai &amp; Snacks</span>{" "}
            cafe
          </h1>
          <p className="mt-5 max-w-md text-lg text-muted-foreground">
            Chai brewed fresh, samosas served hot and waffles worth the drive. {site.services.join(" · ")}.
          </p>
          <div className="mt-8">
            <CtaButtons />
          </div>
        </div>
        <img
          src={hero.url}
          alt="Cups of frothy chai with a samosa and whole spices"
          width={1400}
          height={1050}
          fetchPriority="high"
          className="w-full"
        />
      </section>

      <section className="bg-cream text-cream-foreground">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 py-6 text-base font-medium sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          <p className="flex items-center gap-2">
            <Star className="size-5 shrink-0 fill-current" /> 5.0 rating on Google
          </p>
          <p className="flex items-center gap-2">
            <Clock className="size-5 shrink-0" /> {site.hoursDays}, {site.hours}
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="size-5 shrink-0" /> {site.addressLine}
          </p>
          <a href={site.phoneHref} className="flex items-center gap-2 font-bold underline-offset-4 hover:underline">
            <Phone className="size-5 shrink-0" /> {site.phoneDisplay}
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-script text-xl text-primary">Our menu</p>
            <h2 className="mt-1 text-4xl font-extrabold sm:text-5xl">Find your favourite cup</h2>
          </div>
          <Button asChild variant="link" className="px-0 text-base">
            <Link to="/menu">
              See the full menu <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {menuSections.filter((s) =>
            ["chai", "hot-beverages", "quick-bites", "waffles"].includes(s.id)
          ).map((s) => (
            <Link
              key={s.id}
              to="/menu"
              hash={s.id}
              className="group overflow-hidden rounded-2xl border border-border bg-card"
            >
              <img
                src={s.image}
                alt={s.imageAlt}
                loading="lazy"
                width={900}
                height={1125}
                className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="p-4">
                <h3 className="text-lg font-bold sm:text-xl">{s.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.blurb}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-card">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
          <img
            src={catering.url}
            alt="A catering table with hot chai, cups and samosas"
            loading="lazy"
            width={1400}
            height={933}
            className="aspect-[3/2] w-full rounded-2xl object-cover"
          />
          <div>
            <p className="font-script text-xl text-primary">Chai delivery &amp; catering</p>
            <h2 className="mt-1 text-4xl font-extrabold sm:text-5xl">Chai for a crowd?</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Office meetings, birthdays, family gatherings. We pack freshly made chai in insulated
              containers so it arrives hot and ready to pour.
            </p>
            <Button asChild size="lg" className="mt-7 h-12 rounded-full px-6 text-base font-semibold">
              <Link to="/catering">
                Plan your order <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 md:py-24">
        <p className="font-script text-xl text-primary">Come say hi</p>
        <h2 className="mx-auto mt-1 max-w-2xl text-4xl font-extrabold sm:text-5xl">
          {site.addressLine}, Charlottetown
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Open {site.hoursDays.toLowerCase()}, {site.hours}.
        </p>
        <div className="mt-8 flex justify-center">
          <CtaButtons callLabel={`Call ${site.phoneDisplay}`} />
        </div>
        <a
          href={site.instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
        >
          <Instagram className="size-5 text-primary" /> Follow {site.instagramHandle}
        </a>
      </section>
    </>
  );
}
