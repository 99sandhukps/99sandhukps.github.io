
import { Navigation, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export function CtaButtons({ callLabel = "Call to order" }: { callLabel?: string }) {
  return (
    <div className="flex flex-wrap gap-3">
      <Button asChild size="lg" className="h-12 rounded-full px-6 text-base font-semibold shadow-glow">
        <a href={site.phoneHref}>
          <Phone /> {callLabel}
        </a>
      </Button>
      <Button asChild size="lg" variant="outline" className="h-12 rounded-full px-6 text-base font-semibold text-foreground">
        <a href={site.directionsUrl} target="_blank" rel="noreferrer">
          <Navigation /> Get directions
        </a>
      </Button>
    </div>
  );
}
