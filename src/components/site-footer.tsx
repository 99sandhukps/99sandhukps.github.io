import { Link } from "@/components/link";
import { Clock, Instagram, MapPin, Navigation, Phone } from "lucide-react";

import logo from "@/assets/hi-chai-logo.webp.asset.json";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card pb-24 md:pb-0">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[auto_1fr_1fr]">
        <div>
          <img
            src={logo.url}
            alt="Hi Chai — Chai that Connects"
            width={144}
            height={144}
            loading="lazy"
            className="size-36 rounded-full"
          />
        </div>
        <div className="space-y-3 text-sm text-muted-foreground">
          <p className="font-display text-lg font-bold text-foreground">Find us</p>
          <p className="flex items-start gap-2">
            <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
            <span>
              {site.addressLine}
              <br />
              {site.cityLine}
            </span>
          </p>
          <p className="flex items-center gap-2">
            <Clock className="size-4 shrink-0 text-primary" />
            {site.hoursDays}, {site.hours}
          </p>
          <p className="flex items-center gap-2">
            <Phone className="size-4 shrink-0 text-primary" />
            <a href={site.phoneHref} className="hover:text-foreground">
              {site.phoneDisplay}
            </a>
          </p>
        </div>
        <div className="space-y-3 text-sm text-muted-foreground">
          <p className="font-display text-lg font-bold text-foreground">Explore</p>
          <ul className="space-y-2">
            <li>
              <Link to="/menu" className="hover:text-foreground">
                Menu
              </Link>
            </li>
            <li>
              <Link to="/catering" className="hover:text-foreground">
                Catering
              </Link>
            </li>
            <li>
              <Link to="/visit" className="hover:text-foreground">
                Visit Us
              </Link>
            </li>
            <li>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 hover:text-foreground"
              >
                <Instagram className="size-4 text-primary" /> {site.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="border-t border-border px-4 py-5 text-center text-xs text-muted-foreground">
        © {site.name} Charlottetown · {site.tagline}
      </p>
    </footer>
  );
}

/** Phone-only bar that keeps calling and directions one tap away. */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-border bg-background/95 p-3 backdrop-blur-md md:hidden">
      <Button asChild size="lg" className="rounded-full px-4 font-semibold">
        <a href={site.phoneHref}>
          <Phone /> Call
        </a>
      </Button>
      <Button asChild size="lg" variant="outline" className="rounded-full px-4 font-semibold">
        <a href={site.directionsUrl} target="_blank" rel="noreferrer">
          <Navigation /> Directions
        </a>
      </Button>
    </div>
  );
}
