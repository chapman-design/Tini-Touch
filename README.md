# Tini Touch Aesthetics

Official website for **Tini Touch Aesthetics** — RN-led aesthetic care in South Reno, Nevada.

- **Website:** https://tinitouchaesthetics.com
- **Location:** 5443 Kietzke Ln., Reno, NV 89511
- **Booking:** Square Appointments

## Local Development

```bash
npm install
npm run dev
```

Runs the Vite development server at `http://localhost:3000`.

## Build & Typecheck

```bash
npm run lint
npm run build
```

Production static output is generated in `dist/`.

## Updating Content

Clinic details, hours, phone/email, Square booking URL, services, and FAQs are centralized in `src/data/clinic.ts`.

## Deploying to Firebase Hosting (Spark Plan)

1. Install the Firebase CLI and sign in:
   ```bash
   npm install -g firebase-tools
   firebase login
   ```
2. Link your Firebase project (run once from the repo root):
   ```bash
   firebase use --add
   ```
3. Build and deploy static hosting:
   ```bash
   npm run build
   firebase deploy --only hosting
   ```

## Custom Domain DNS Notes

To connect `tinitouchaesthetics.com` without changing nameservers or affecting email:
- Keep existing nameservers (`NS1/NS2.PARKING.BUSINESSIDENTITY.LLC`), `MX` records, and existing email `TXT` records untouched.
- Add the new ownership verification `TXT` record provided by Firebase Hosting.
- Update only the `@` and `www` `A` records to the Firebase Hosting IP address(es).
