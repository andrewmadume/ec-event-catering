# EC Event Catering

Luxury hospitality website built with React 19, TypeScript, React Router and Vite. No business contact details, prices, confirmed menu availability, reviews or location have been invented.

## Develop and build

Use Node 22.12+ or 24 and npm. Run `npm ci`, `npm run dev`, and `npm run build`. Preview a production build with `npx vite preview --configLoader runner`. On restricted Windows environments esbuild's dependency scanner may be unable to enumerate an ancestor directory; production build and production preview work with the runner config loader. Normal development works outside that restriction.

## Content management

Edit `src/config/site.ts`. This centralises contact channels, WhatsApp (international number), currency, production URL, services, menu items and visibility/availability, package details, gallery categories, optional services and authorised testimonials. Empty direct contact channels are intentionally hidden. Optional services and testimonials remain unpublished until confirmed content is supplied. Menu and package ideas are visibly labelled as unconfirmed. Replace stock photography with authorised company assets when available.

The gallery uses standard Unsplash photographs via images.unsplash.com. They are illustrative and explicitly identified as stock throughout the site; they are not representations of company events. The free Unsplash licence permits commercial use: https://unsplash.com/license. All image identifiers live in the configuration. Google Fonts hosts Cormorant Garamond and Inter.

## Quote/contact forms and delivery contract

Without `site.quoteEndpoint`, the form validates locally, explicitly says nothing has been sent, and lets the visitor download a text summary. No enquiry storage, email transmission or analytics is enabled. WhatsApp appears when a real number is configured; the quotation option validates the form and opens a prefilled message for the visitor to send.

To enable delivery, implement an HTTPS same-origin POST endpoint (for example `/api/enquiry`) and set `site.quoteEndpoint`. JSON properties are: name, company, phone, whatsapp, email, eventType, date, location, venue, guests, time, service, package, menu, dietary, instructions, additional, budget, consent, website, startedAt. Contact enquiries omit event fields. An endpoint implementation is supplied in `functions/api/enquiry.ts` for Cloudflare Pages; configure the secrets and Turnstile described below before enabling it.

The UI considers delivery confirmed ONLY when the server returns a successful HTTP status and `{ "delivered": true }`. The server must return this only after its provider acknowledges acceptance. This means accepted for delivery, not proof of inbox receipt. Return 4xx for invalid/spam requests and 5xx for provider failures; never include credentials or provider response bodies. The UI preserves a downloadable summary after a delivery error.

### Supplied Cloudflare Pages handler

`functions/api/enquiry.ts` implements server-side size/type/required-field validation, same-origin enforcement, consent, honeypot, completion-time checks, Cloudflare Turnstile verification (including expected hostname), hashed-IP hourly throttling through KV, and Resend email acceptance checks. KV counters are a best-effort abuse limit rather than an atomic quota; use Cloudflare WAF rate limits as an additional control for high traffic. The handler returns 503 when required configuration is absent. It logs no enquiry contents.

In Cloudflare Pages, add secret `RESEND_API_KEY`, a verified sending address in `QUOTE_FROM`, recipient in `QUOTE_TO`, exact HTTPS origin in `ALLOWED_ORIGIN`, and `TURNSTILE_SECRET`. Bind a KV namespace named `QUOTE_RATE_LIMIT`. Create a Turnstile widget restricted to the production hostname, put its public key in `site.turnstileSiteKey`, and set `site.quoteEndpoint` to `/api/enquiry`. Configure privacy/retention text before enabling it. Test provider failure, valid submission, challenge expiry and real mailbox delivery. Secrets belong in the hosting dashboard, never in Git. GitHub Pages cannot execute this handler.

Server requirements: validate all input again, limit request size, enforce same-origin requests, reject honeypot and unreasonable completion times, verify consent, restrict recipients to server configuration, rate-limit and use a server-verified anti-bot challenge, escape any HTML, and never expose API keys. Review retention, legal privacy contact, and provider processing terms for the business's verified jurisdiction before enabling delivery. The current privacy page clearly states configuration is pending.

## Hosting

Preferred Cloudflare Pages: connect this GitHub repository, production branch `main`, build command `npm ci && npm run build`, output directory `dist`, Node 24. Set `SITE_URL` to the verified origin (no trailing slash) and `VITE_SITE_URL` to the full canonical site root (no trailing slash). Keep `DEPLOY_BASE` unset for a root deployment. `_redirects` supplies SPA fallback and `_headers` supplies security headers. Do not enable the enquiry endpoint until the server secrets and challenge are configured.

GitHub Pages fallback: `.github/workflows/deploy.yml` builds on pushes to `main` and publishes through Pages Actions. In repository Settings > Pages, select **GitHub Actions** as Source. This setting requires repository administration access and cannot be changed by the available GitHub connector. Workflow build uses `/ec-event-catering/` as the asset/router base. Route-specific index files support direct route navigation; 404.html preserves the SPA fallback (unknown routes retain the platform's HTTP 404). GitHub Pages cannot run Cloudflare Functions; use another same-origin server/proxy for delivery or retain the honest download/WhatsApp flow.

No fake analytics IDs are included. Add tracking only after the business provides an actual ID and its applicable consent requirements. Search Console setup requires domain/property verification. Address-based LocalBusiness structured data is intentionally withheld until a real location is confirmed; verified business name is used in Organization data. Metadata, canonical URLs, route documents, Open Graph previews, robots and sitemap are generated at build time. Without `SITE_URL`, indexing is disabled to avoid publishing an invented canonical domain.

## Launch configuration still required

- Confirm telephone, WhatsApp, email, address/area, hours, social profiles and currency.
- Approve actual menus, prices/availability, package inclusions and guest ranges.
- Supply official logo if available, authorised event photography and genuine testimonials.
- Connect hosting, verify the live URL and domain, then configure metadata environment variables.
- Configure and test enquiry provider delivery with a real mailbox; confirm privacy details.

## Verification

`npm run build` runs strict TypeScript checks, Vite production bundling and SEO generation. `npm test` checks generated route metadata, all emitted local asset references, and the hosting base path. Browser QA covers menu filtering, gallery filtering/lightbox/Escape, package expansion, required-field validation, enquiry summary feedback, mobile navigation and responsive widths. See the delivery report for actual deployment and verification state.
