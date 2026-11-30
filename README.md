# Nguyễn Hồ Đức Huy — Hospitality Portfolio

A premium, responsive personal portfolio for a hotel receptionist / hospitality professional. Built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion and Animate UI motion tokens.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Before publishing

1. **CV PDF** — regenerate the PDF after editing contact details:

   ```bash
   npm run generate:cv
   ```

   Output: `public/cv/Nguyen-Ho-Duc-Huy-CV.pdf`
3. **Canonical URL** — set `NEXT_PUBLIC_SITE_URL` to your deployed domain for correct metadata and structured data.
4. **Personal website / social links** — add them in `lib/content.ts` and `lib/site.ts` once available.

## Assets

- Portrait: `public/images/portrait.jpg` (the image you provided).
- Favicon: `app/icon.svg`.
- Fonts: self-hosted via `@fontsource-variable` (Cormorant Garamond + Inter), including Vietnamese subsets.

## Structure

```
app/                  Routes, metadata, global styles
components/layout/    Header, footer, skip link
components/sections/  Hero, about, experience, skills, education, objective, contact
components/ui/        Shared buttons and reveal wrapper
components/providers/ English/Vietnamese language state
lib/                  Content dictionary and site constants
scripts/              CV PDF generator
```

## Motion

Motion is deliberately subtle: fade + 16px rise + light blur on scroll, quick press feedback, and a small mobile-menu entrance. Values come from Animate UI tokens; reduced-motion preferences are respected and CSS transitions are neutralised.

Content is intentionally limited to the information you supplied — no invented experience, certificates, languages or achievements.
