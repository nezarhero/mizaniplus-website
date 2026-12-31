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

## Five-image primary gallery (2026-12-31)
- The owner-selected primary slots are dashboard, financial overview, side menu, calendar and financial health. The hero remains unchanged. The native, initially collapsed More/Less disclosure reveals cash forecast, spending analysis, accounts, budgets, transactions, finance tools and design styles. Desktop has five columns; mobile has one full-width snap slide per view with translated previous/next controls and position indicators. Arabic follows RTL navigation.
- `cash_forecast.webp` in each language is the owner-provided 31 December 2026 forecast capture (90 days / 6 months / 12 months), unmodified. `financial_health.jpg` is the corresponding original 30 December development-capture from the uploaded QA archive. These are sample screenshots rather than guarantees of release behavior or financial outcomes. All previously uploaded photo files remain in Git.
- Asset and script revision is `20261231-4`. The updated test verifies order, distinct asset hashes, all locales and formats, and simulated one-slide LTR/RTL navigation. No changes were made to the privacy/legal/support pages or the Android application.

## Pre-release public content and FAQ (2026-12-31)
- Use the owner's approved slogans in AR/DE/EN; preserve the hero phone, five-image gallery, optional seven images and existing layout. Add nine localized feature cards and ten localized questions, including the free/Premium boundary, first 30 days of limited advertising (not a Premium trial), forecast limitations, local data and encrypted MZB backup guidance, based on the V1.0 help guide at `515ef82eb10442736f271e0e4a0a0efeb1385c92`. No pricing, purchase activation, public launch date, or new privacy claims.
- Add a canonical URL, descriptive localized title and meta description, link preview metadata and robots.txt referencing the existing sitemap. The single-URL language selector is preserved; no separate language pages or hreflang are claimed.
- Revision `20261231-5`. Privacy, legal, support form, app code and screenshots remain unchanged; confirm production purchase verification, actual ad behavior and support delivery before public launch.

## Secure contact form – on-demand verification (2026-12-31)
- Turnstile library is prepared in advance; a fresh contact challenge is generated only when a valid form is submitted. The Managed widget appears only when interaction is needed. The submit button, fields and language selector are locked during the attempt to prevent double submissions. On a server-confirmed expired/used token, one new challenge is allowed; delivery failures are never automatically retried. The separate email-app fallback preserves the typed message and does not claim delivery.
- The Pages Function checks the real origin, allowed hostnames and declared action, rejects malformed/oversize submissions and honeypots, validates every token with Siteverify before calling Resend, and separates verification configuration, expired token, security rejection and delivery errors. During migration, an omitted action from a cached legacy form is still accepted only with successful verification and a valid hostname. No tokens, email addresses, messages or secrets are logged. The existing external providers, contact destination and stated data-processing purposes are unchanged.
- Production environment: the public CONTACT_TURNSTILE_SITE_KEY and secret TURNSTILE_SECRET_KEY must belong to the same widget with mizaniplus.de (and www.mizaniplus.de if used) allowed. Verify in Cloudflare Turnstile and Pages production environment settings; never put the secret in source or share it in chat. Resend must have a valid key and verified sender domain for CONTACT_FROM_EMAIL. A ready GET only confirms presence of settings, not their validity or email delivery.
- If submission fails, inspect the Pages Function log for the sanitized Turnstile error code and hostname/action booleans. Invalid or missing secret: verify the pair and redeploy after changing production variables. Expired/duplicate: retry with a new token. Invalid response: check the matching widget/secret, domains and token generation. Provider rejection: check Resend delivery and quota. A real accepted message still requires inbox confirmation.
- Tests: `node --test tests/*.test.cjs` uses mocked verification and email services and checks translated front-end state, one-send behavior, failure preservation, retry limits, mandatory server verification, and fallback. No real mail is sent by these tests.

## Arabic hero and compact FAQ (2026-12-31)
- Arabic headline follows the owner-approved German visual rhythm with three right-aligned lines on desktop (centered on phones): كن / المدير المالي / لحياتك, with the final line in the existing teal. German and English headline text and styling are unchanged.
- The FAQ displays five priority questions (free, Premium, internet, local data, availability). The initially closed native More questions disclosure reveals the remaining five (trial, backup, accounts/currencies, health/forecast, languages); no answers were deleted or changed. Labels are localized, and existing image gallery and contact flow are unchanged.
- Revision `20261231-7`; both website and contact regression suites must pass before publishing.
