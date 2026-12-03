# AB Construction

Responsive React + TypeScript + Vite corporate construction website for Harare, Zimbabwe.

## Develop and deploy

Use Node 22+. Run `npm ci`, then `npm run dev`. Production: `npm run build` and `npm run preview`. Vite base is `/ab-construction/`. The postbuild script creates real HTML entry points for every known route so GitHub Pages refreshes work. Unknown routes load the app's not-found view through `404.html`.

Pushing main runs `.github/workflows/deploy.yml`, builds the app and deploys the `dist` artifact. Repository Settings > Pages must use GitHub Actions. The workflow tries Pages enablement; if the repository token lacks administration permission, an owner must enable Pages once. Expected URL: https://andrewmadume.github.io/ab-construction/ . Do not describe the URL as deployed until verified.

## Features

Responsive sticky navigation and mobile menu; homepage; corporate profile; 12 detailed service pages; service search; nine clearly labelled demonstration projects; category filters and search; project details and accessible native-dialog image lightbox; sector expertise and HSE; equipment application filters; careers expression-of-interest form; contact page and city-level map; comprehensive project enquiry form with document validation; sample testimonial carousel; FAQ accordions; privacy notice, terms, 404, metadata, sitemap and structured data.

## Content integrity

All portfolio entries are illustrative, not actual AB Construction projects. Testimonials are labelled samples. Company history, achievements, certifications, registrations, project statistics and staff qualifications are not invented. Equipment categories are planning information, not an ownership/availability claim. No actual vacancies are advertised. Contact numbers, WhatsApp, email, office hours, street address and social links await verified company information. Click-to-call, external WhatsApp and social buttons should be added only after those details are supplied. Before/after comparison awaits verified paired photographs.

Edit service, project and FAQ records in `src/data.ts`. Add verified machinery records and photographs only after ownership, operation or access is established. Remove demonstration labels only when evidence and client permissions support actual project content.

## Enquiries and future backend

GitHub Pages is static hosting. By default forms validate input and download an enquiry **draft**, with a unique local reference. Drafts are NOT sent, do not upload attachments and are not stored in a company database. No fake success message or browser-based admin login is provided.

To enable delivery, configure `VITE_ENQUIRY_ENDPOINT` before building. The public endpoint must accept multipart POST data and return HTTP success with JSON `{ "status": "received", "reference": "SERVER-ISSUED-REFERENCE" }` only after durable receipt. Allowed file extensions: PDF/JPG/JPEG/PNG/DOCX/XLSX/DWG/DXF, max 5 files, max 10 MB each. The backend must independently validate and sanitise all fields, dates, email and phone numbers; validate MIME/signatures as well as extension; scan uploads; isolate private storage; implement rate limits, CORS, bot verification, safe email notifications, retention/deletion and abuse protection. The honeypot is only a frontend aid. Never expose private keys in VITE variables or source.

Future secure admin integration should use server-side authentication and role-based permissions for project/service/equipment/vacancy CRUD, enquiry tracking and assignment, private applications and uploads, dashboard aggregates, settings and audit logging. `/admin` is a public integration information page with no credentials, data or management actions. Review privacy/legal text before collecting live submissions. Production credentials and provider accounts were not supplied.

## Imagery

Illustrative photographs are downloaded from Unsplash and served locally, with image source URLs in `scripts/assets.mjs`. They do not represent AB Construction projects. Manrope is distributed under SIL Open Font License; license is included with the font. Images use lazy loading except the hero; local fonts use swap; reduced-motion preferences are honoured.
