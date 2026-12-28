import { Link } from "@/components/link";
import { Phone } from "lucide-react";

import logo from "@/assets/hi-chai-logo.webp.asset.json";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

const links = [
  { to: "/menu", label: "Menu" },
  { to: "/catering", label: "Catering" },
  { to: "/visit", label: "Visit Us" },
] as const;

export function SiteHeader({ currentPath }: { currentPath: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 sm:px-6">
        <Link to="/" className="flex shrink-0 items-center" aria-label="Hi Chai home">
          <img src={logo.url} alt="Hi Chai" width={64} height={64} className="size-14 sm:size-16" />
        </Link>
        <nav aria-label="Main" className="flex min-w-0 items-center gap-1 sm:gap-2">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              active={currentPath === l.to}
              className="rounded-full px-2.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-primary sm:px-4 sm:text-base"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Button asChild className="hidden rounded-full font-semibold md:inline-flex">
          <a href={site.phoneHref}>
            <Phone /> {site.phoneDisplay}
          </a>
        </Button>
      </div>
    </header>
  );
}
