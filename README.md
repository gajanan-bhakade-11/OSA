# Octopus Science Academy — Website

Modern, dark-themed Next.js website for **Octopus Science Academy** (MHT-CET, JEE Main & Advanced, and NEET coaching).

## Tech Stack
- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React

## Local Development
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

## Updating Institute Details & Placeholders
All unverified details are clearly marked as editable placeholders and centralized in two files:
1. `src/config/siteConfig.ts` — Campus street address, phone number, WhatsApp number, email, opening hours, social handles, and Google Maps query.
2. `src/data/academyData.ts` — Trust statistics (`verifiedValue`), Faculty profiles, Student Results, Campus Gallery items, Student Testimonials, and FAQs.

## Enquiry Form Backend
`POST /api/enquiry` validates inputs server-side, stores submissions in `data/enquiries.json` (when `ENABLE_LOCAL_ENQUIRY_STORE` is not `"false"`), and optionally forwards enquiries to `ENQUIRY_WEBHOOK_URL` if set in `.env.local`.
