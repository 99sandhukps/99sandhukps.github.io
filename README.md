# Hi Chai — static website

Adapted from the supplied Lovable source. React renders all four pages to HTML at build time; there is no runtime server or database. Existing page content, styles, local images, phone and directions links, and map embed are retained. The original Lovable source is separate and is not overwritten.

## Local build

Install Node.js 22 or later, then run `npm install` and `npm run build`. The generated `dist/` folder contains the complete static website. Preview with `python3 -m http.server 8000 --directory dist` and open http://localhost:8000. Stop with Ctrl+C. Commit the generated package-lock.json after a successful install.

## Cloudflare Pages

Connect this repository to Pages using Git integration. Set production branch `main`, framework preset None, build command `npm run build`, output directory `dist`, root directory blank (repository root). Use Node.js 22. Verify the preview before connecting hichai.ca. The domain can remain registered with GoDaddy; preserve email and DNS records when changing nameservers.

## Editing

- `src/lib/site.ts`: address, hours, phone, Instagram and maps.
- `src/lib/menu.ts`: menu text and items.
- `src/pages/`: content for each of the four pages.
- `src/styles.css`: brand styles.
- `public/images/`: all seven original images.

This conversion has been inspected but not built in the preparation environment because npm registry access was unavailable. Run the local build and test all pages before deployment. All links and canonical URLs assume root-domain hosting (such as hichai.ca), not a GitHub project subdirectory.
