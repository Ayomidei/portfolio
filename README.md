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

## Contact form setup

The contact form sends a confirmation email to the sender, a new-enquiry notification to you, and appends the submission to a Google Sheet. Configure these server-only variables in `.env.local` (see `.env.example`) and in your deployment environment:

- `RESEND_API_KEY`: API key from [Resend](https://resend.com/).
- `CONTACT_FROM_EMAIL`: sender address on a domain verified with Resend.
- `CONTACT_NOTIFICATION_EMAIL`: address where you want to receive enquiry notifications.
- `GOOGLE_SERVICE_ACCOUNT_EMAIL` and `GOOGLE_PRIVATE_KEY`: service account credentials. Store the private key with newlines as `\n`.
- `GOOGLE_SHEET_ID`: ID from the Google Sheet URL.
- `GOOGLE_SHEET_NAME`: tab name for submissions (defaults to `Enquiries`).

Enable the Google Sheets API for the service account's Google Cloud project, share the target sheet with the service account email as an editor, and create a tab with columns for timestamp, name, email, project type, budget, and message. Keep `.env.local` and all credentials out of source control.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
