
import { CtaButtons } from "@/components/cta-buttons";
import { menuSections } from "@/lib/menu";

export const description =
  "The Hi Chai menu: cardamom chai, Madras coffee, samosas, Bombay bhel, paneer pizza sandwich and waffle desserts in Charlottetown.";

export const pageTitle = "Menu — Hi Chai Charlottetown";

export default function MenuPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 md:py-20">
      <p className="font-script text-2xl text-primary">Our menu</p>
      <h1 className="mt-2 text-5xl font-extrabold sm:text-6xl">
        Relax with a cup of <span className="text-copper">chai</span>
      </h1>
      <p className="mt-4 max-w-xl text-lg text-muted-foreground">
        A taste of what we serve. Call or drop by for today&apos;s full list and prices.
      </p>

      <div className="mt-12 space-y-12">
        {menuSections.map((s, i) => (
          <section
            key={s.id}
            id={s.id}
            className="grid scroll-mt-28 gap-6 rounded-3xl border border-border bg-card p-4 sm:grid-cols-[14rem_1fr] sm:p-6"
          >
            <img
              src={s.image}
              alt={s.imageAlt}
              width={900}
              height={1125}
              {...(i === 0 ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
              className="aspect-[4/3] w-full rounded-2xl object-cover sm:aspect-[4/5]"
            />
            <div>
              <h2 className="text-3xl font-extrabold">{s.title}</h2>
              <p className="mt-1 text-muted-foreground">{s.blurb}</p>
              <ul className="mt-5 divide-y divide-border">
                {s.items.map((item) => (
                  <li key={item.name} className="py-3">
                    <p className="font-display text-lg font-bold">{item.name}</p>
                    <p className="text-sm text-muted-foreground">{item.note}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      <div className="mt-14 rounded-3xl bg-cream p-8 text-cream-foreground">
        <h2 className="text-3xl font-extrabold">Ready when you are</h2>
        <p className="mt-2 mb-6">Call ahead for pickup, or come in and order at the counter.</p>
        <CtaButtons />
      </div>
    </div>
  );
}
