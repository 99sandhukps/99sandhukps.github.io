import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { SiteHeader } from "../src/components/site-header";
import { MobileActionBar, SiteFooter } from "../src/components/site-footer";
import Index, * as homeMeta from "../src/pages/index";
import Menu, * as menuMeta from "../src/pages/menu";
import Catering, * as cateringMeta from "../src/pages/catering";
import Visit, * as visitMeta from "../src/pages/visit";

const output = "dist";
rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });
cpSync("public", output, { recursive: true });

function document({ path, title, description, children }: { path: string; title: string; description: string; children: ReactNode }) {
  const canonical = "https://hichai.ca" + (path === "/" ? "/" : path + "/");
  return "<!doctype html>\n" + renderToStaticMarkup(
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="author" content="Hi Chai" />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="icon" type="image/png" href="/favicon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600..800&family=DM+Sans:opsz,wght@9..40,400..700&family=Kaushan+Script&display=swap" />
        <link rel="stylesheet" href="/styles.css" />
      </head>
      <body>
        <SiteHeader currentPath={path} />
        <main>{children}</main>
        <SiteFooter />
        <MobileActionBar />
      </body>
    </html>
  );
}

const pages = [
  { path: "/", meta: homeMeta, body: <Index /> },
  { path: "/menu", meta: menuMeta, body: <Menu /> },
  { path: "/catering", meta: cateringMeta, body: <Catering /> },
  { path: "/visit", meta: visitMeta, body: <Visit /> },
];
for (const page of pages) {
  const folder = join(output, page.path.slice(1));
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, "index.html"), document({ path: page.path, title: page.meta.pageTitle, description: page.meta.description, children: page.body }));
  console.log(`Generated ${page.path}`);
}
writeFileSync(join(output, "404.html"), document({ path: "/404", title: "Page not found — Hi Chai", description: "This page could not be found.", children: <div className="mx-auto max-w-5xl px-4 py-12"><h1 className="text-5xl font-extrabold">Page not found</h1><p className="mt-4"><a href="/" className="text-primary underline">Return home</a></p></div> }));
writeFileSync(join(output, "sitemap.xml"), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + pages.map(p => `<url><loc>https://hichai.ca${p.path === "/" ? "/" : p.path + "/"}</loc></url>`).join("") + "</urlset>\n");
writeFileSync(join(output, ".nojekyll"), "");
