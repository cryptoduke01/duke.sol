# iamduke.xyz

A static Next.js App Router site for Duke (Akachukwu Egboluche).

## Local development

Use Node 24 and pnpm 11. Install the dependencies and Playwright browser once.

```sh
pnpm install
pnpm exec playwright install chromium --only-shell
pnpm build
pnpm dev
```

Set `CV_PHONE` in the ignored `.env.local` file or in the host's build environment. The PDF generator adds the number only to its private print tab. Without the variable it produces a PDF without a phone number.

## Content

Edit [content/site.ts](content/site.ts). Confirm a pending item by supplying its date and proof and removing the corresponding `todo` and comment. The build lists unfinished items. Only complete ledger rows appear on the home page. The first 12 appear immediately and any additional entries go in a native disclosure.

Dates, the footer and the January 2027 change of location are evaluated at build time. Rebuild to apply changes. The site and PDF use one self-hosted Latin subset of Lora. The share images and icons use a static Medium instance of the same font at build time. To regenerate both files, run `sh scripts/subset-fonts.sh`.

Project artwork lives in `public/marks/`. Set a project’s `mark` in `content/site.ts` to a filename in that folder, or omit it for a monogram. Social icons and the Solana mark come from [Simple Icons](https://github.com/simple-icons/simple-icons/tree/13.21.0) (CC0). The sharing cards use a local snapshot of the X avatar at `scripts/dukedotsol.jpg`.

## Build and check

```sh
pnpm lint
pnpm build
pnpm verify
pnpm start
```

The build generates the social images, icons and security contact, exports the site, removes unused router data and hydration scripts, and prints the exported CV to `out/resume.pdf`. The theme switch and copy button run independently. The theme initially follows the system appearance. A manual choice of white, black or brown persists in local storage. Print always uses black on white. Vercel builds use a bundled Linux Chromium to print the CV. The build fails if the PDF exceeds one A4 page. The development server previews the PDF from the most recent build at startup.

Verification uses Playwright and Poppler's `pdftotext`. It checks the redirects, transfer size, keyboard focus, narrow screens, JavaScript-disabled navigation, clipboard interaction and CV text. Full-page captures are saved under `build/`. The preview server listens on `http://127.0.0.1:4173` by default.

Serve `out/` with clean URLs and `404.html` as the error page. The local server, Next development configuration and generated `_redirects` use the same permanent redirects as `vercel.json`. Other static hosts need equivalent HTTP 301 rules.
