# Mizani Plus – Official website

Static multilingual (German / English / Arabic) promotional website for Mizani Plus.

## Cloudflare Pages configuration
- Repository: `nezarhero/mizaniplus-website`
- Production branch: `main`
- Framework preset: `None`
- Build command: leave empty
- Build output directory: `.`

## Publish
Upload all files and the `assets` folder to the root of the GitHub repository, then deploy via Cloudflare Pages. After the Pages deployment succeeds, add `mizaniplus.de` under **Custom domains** and follow Cloudflare's DNS instructions for the GoDaddy-registered domain. Do not alter nameservers until Cloudflare displays the exact assigned values and you have reviewed existing DNS records, especially email records.

## Before public launch
- Replace sample screenshots containing potentially personal amounts with anonymized/demo data.
- Complete and legally review `legal.html` and `privacy.html`, including responsible party, address, actual hosting/privacy disclosures.
- Add real support contact to `support.html`.
- Add the official Google Play listing URL only after publication.
- Verify claims against the final Android release.

No build tools or remote fonts are required for the static pages. The language preference is stored locally. The privacy notice describes the existing Cloudflare hosting, Web Analytics and conditional contact-form services; verify the deployed settings rather than inferring them from the static source.

## V1.0 gallery and privacy update (2026-12-31)
- The hero retains the original phone frame and layout; its localized `dashboard.jpg` is the current turquoise-balance home screenshot.
- The gallery shows ten selected original pre-V1.0 screenshots per locale (AR/DE/EN). All 45 uploaded images and the legacy fallback assets remain available in Git; only the selected ten are rendered. Each image declares its own `data-screenshot` key, with a matching localized caption and German fallback. No financial-health or older cash-forecast screenshot was added.
- Reviewed app source `515ef82eb10442736f271e0e4a0a0efeb1385c92` on the owner-designated integration branch. The website now accurately describes local readability and the 24-hour free-tier write grace, the HTTPS reachability check, user-requested reference FX requests, local receipts and backup/app-lock limits, the UMP consent flow, inactive real purchases, hidden social buttons, and voluntary closed-test contact/feedback processing. The privacy notice, legal notice and support text have been updated without changing controller details or services.
- **Release gates:** this is a source-based disclosure, not legal certification or a completed Play Data safety form. Before requesting final production review, inspect the merged manifest and dependency versions in the signed AAB; verify AdMob messages and ad requests, actual data flows and deletion/retention, Cloudflare and contact configuration, third-party safeguards, and any secure purchase-verification backend. Update the policy and Play Console Data safety to match the actual shipped build. Do not mark advertising/SDK data as uncollected merely because the ledger is local. Do not enable real purchases or claim public availability before verification and approval.
- Regression check: `node --test tests/site_gallery.test.cjs` (gallery assets, locale/RTL switching, fallback, disclosure text). No build step is required.

- Gallery URLs have a shared revision (`20261231-2`) in `index.html` and `script.js` to bypass stale browser image and script caches. The homepage loads the matching uniquely named `script-20261231-2.js` (an exact copy of `script.js`) to prevent the older cached positional-gallery script from replacing the new screenshots. When replacing gallery photos, update the canonical script and HTML revision, publish a matching new versioned script, and update the regression test. The original photo files stay in their locale directories.
