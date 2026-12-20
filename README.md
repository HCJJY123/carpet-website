This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Release and tracking controls

Follow [the site guide](SITE_OPS_GUIDE.md) for release checks, approvals and rollback. Production tracking changes require specific owner approval. The following settings document the integration only.

```bash
NEXT_PUBLIC_GA4_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_CLARITY_PROJECT_ID=xxxxxxxxxx
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=SNIrO_J6kr1i6I36kSlpbPwsNdu4NiF6jmI2IoAJWWo
NEXT_PUBLIC_GOOGLE_ADS_FORM_CONVERSION_SEND_TO=AW-XXXXXXXXX/XXXXXXXXXXXX
```

Tracking behavior:

- GA4 loads globally and records route-level page views.
- Microsoft Clarity loads globally when `NEXT_PUBLIC_CLARITY_PROJECT_ID` is set.
- Contact form success fires GA4 `generate_lead`.
- Contact form success fires Clarity `contact_form_submit`.
- If Google Ads conversion `send_to` is provided, form success also fires a Google Ads `conversion` event.
