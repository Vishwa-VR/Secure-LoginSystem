# Vaultline — Secure Login System

Vaultline is an interactive preview of a sign-in and account access experience. From the home page you can try the demo without entering anything, fill out the registration and sign-in forms with made-up details, and sign out from the account overview.

This preview does not authenticate users or create accounts. Form details are not sent to a server, and the preview session is cleared on refresh or sign-out. Do not enter a real password.

## Local development

Use Node.js 24 and pnpm. Install dependencies with `pnpm install`, then start the app with `pnpm dev` and open port 3000.

The app uses React, TypeScript, TanStack Start, Vite, and Tailwind CSS, with Netlify handling deployment. The preview screens live in `src/routes/index.tsx`; the sample account is in `src/lib/auth-preview.ts`.

## Roadmap

See [PLAN.md](PLAN.md) for managed authentication and password hashing, server-side validation, protected sessions and logout, and optional two-factor authentication.
