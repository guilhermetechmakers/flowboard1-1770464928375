# FlowBoard

AI-assisted collaborative visual board for teams to organize ideas, research, data, and workflows as connected flowchart nodes.

## Tech Stack

- **React 18** with TypeScript
- **Vite** for build tooling
- **React Router 6** for routing
- **Tailwind CSS v3** with custom design system
- **Shadcn/UI** (Radix UI primitives)
- **Recharts** for data visualization
- **React Hook Form** + **Zod** for forms
- **TanStack Query** for data fetching
- **Sonner** for toasts

## Setup

```bash
npm install
npm run build
```

If the build fails with "vite: not found", devDependencies may have been skipped (e.g. when `NODE_ENV=production`). Run:

```bash
NODE_ENV=development npm install
npm run dev
```

## Scripts

- `npm run dev` – Start development server
- `npm run build` – Production build
- `npm run preview` – Preview production build
- `npm run lint` – Run ESLint

## Pages Implemented

- **Landing** – Hero, features, pricing, footer
- **Auth** – Login, Signup, Forgot Password, Email Verification
- **Dashboard** – Overview, Projects, Templates, Import/Export, Settings, Users, Billing, Admin, Profile
- **Board** – Visual canvas with toolbar, node palette, AI agent panel
- **Checkout** – Plan selection and payment form
- **Legal** – Terms, Privacy
- **About** – Help, FAQ, Contact
- **Errors** – 404 Not Found, 500 Server Error

## Design System

Colors follow the FlowBoard UI Guide:
- Primary: #0B63FF (FlowBoard Blue)
- Accent/Success: #17B978
- Warning: #FFB020
- Error: #E02424

Typography uses Inter with the specified hierarchy (H1 48px, H2 32px, etc.).
