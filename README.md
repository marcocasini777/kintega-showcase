# Kintega Showcase

Public portfolio showcase for **Kintega**, a full-stack SaaS web application for mobile offer discovery, credits, rewards and operational admin workflows.

> This is a **recruiter-safe showcase repository**. The production repository remains private. Sensitive implementation details, environment variables, credentials, full database policies and private business logic are intentionally excluded.

## Live Demo

🌐 **https://kintega.com**

## Product Summary

Kintega helps users discover verified mobile offers from advertising partners, earn platform credits after partner-approved completions, track wallet progress and redeem digital rewards.

The project demonstrates the ability to build a real SaaS product with:

- authentication and onboarding
- mobile offerwall integrations
- task/click tracking
- provider postback handling
- wallet ledger and credit accounting
- reward goals and redemption flow
- fraud checks and trust score logic
- admin operations dashboard
- provider profitability controls
- multi-route full-stack architecture

## Showcase Screenshots

| Landing Page | Dashboard |
|---|---|
| ![Landing page](screenshots/landing-page.png) | ![Dashboard overview](screenshots/dashboard-overview.png) |

| Offer Flow | Wallet |
|---|---|
| ![Offers flow](screenshots/offers-flow.png) | ![Wallet page](screenshots/wallet-page.png) |

| Admin Operations |
|---|
| ![Admin operations](screenshots/admin-operations.png) |

## Tech Stack

**Frontend**
- Next.js App Router
- React
- TypeScript
- Tailwind CSS

**Backend / Platform**
- Next.js Route Handlers
- Supabase Auth
- Supabase/PostgreSQL
- Server-side actions
- Protected routes

**Integrations**
- CPALead offerwall/offers
- CPX Research surveys/offerwall/callbacks
- AdGem offerwall
- Generic provider postback layer
- External advertiser conversion callbacks

**Deployment**
- Vercel

## Key Features

### User Application
- Public landing page
- Sign up / login / logout
- Google auth callback flow
- Password reset flow
- Onboarding
- Dashboard overview
- Earn section
- Surveys section
- Tasks flow
- Task launch and status pages
- Wallet page
- Rewards and reward goals
- Redemption history

### Offerwall & Provider Logic
- Provider routing layer
- CPALead offer fetching
- CPALead click tracking
- CPX surveys and offerwall endpoints
- CPX callback validation
- AdGem offerwall endpoint
- Generic postback route for provider conversion events

### Wallet & Rewards
- Wallet account creation
- Credit ledger
- Conversion-to-credit logic
- Reward goal tracking
- Reward redemption requests
- Redemption history
- Reversal handling

### Admin Console
- Admin dashboard
- Users management
- Providers management
- Tasks management
- Rewards management
- Redemptions review
- Fraud/manual review workflows
- Profitability controls
- Provider and mapping-level profit actions
- Daily profitability snapshots
- Controlled auto-pause logic

### Security / Reliability Concepts
- Protected user routes
- Admin-only route guards
- Provider token/HMAC verification layer
- IP hashing utilities
- Click protection
- Fraud flag creation
- Trust score adjustments
- Suspicious postback logging
- Duplicate/reversal checks

## Architecture

![Architecture overview](docs/architecture.svg)

More details:

- [Technical Architecture](docs/TECHNICAL_ARCHITECTURE.md)
- [API and Integrations](docs/API_AND_INTEGRATIONS.md)
- [Route Map](docs/ROUTE_MAP.md)
- [Data Model Overview](docs/DATA_MODEL_OVERVIEW.md)
- [Security and Privacy](docs/SECURITY_AND_PRIVACY.md)
- [Showcase Scope](docs/SHOWCASE_SCOPE.md)

## Public Repository Structure

```text
kintega-showcase/
├── README.md
├── RECRUITER_NOTES.md
├── LICENSE.md
├── docs/
│   ├── architecture.svg
│   ├── TECHNICAL_ARCHITECTURE.md
│   ├── API_AND_INTEGRATIONS.md
│   ├── ROUTE_MAP.md
│   ├── DATA_MODEL_OVERVIEW.md
│   ├── SECURITY_AND_PRIVACY.md
│   └── SHOWCASE_SCOPE.md
├── screenshots/
│   ├── landing-page.png
│   ├── dashboard-overview.png
│   ├── offers-flow.png
│   ├── wallet-page.png
│   └── admin-operations.png
└── components-demo/
    ├── README.md
    ├── PageHero.tsx
    ├── StatCard.tsx
    ├── StatusBadge.tsx
    └── SmartEarnButton.tsx
```

## What I Built

I designed and developed the application end-to-end, including:

- product flows and UX structure
- user-facing dashboard and reward flows
- provider integrations and API routes
- Supabase auth/database integration
- admin workflows
- wallet and redemption logic
- fraud/profitability support modules
- Vercel deployment setup

## Notes for Recruiters

This repository is intended to show product thinking, SaaS architecture, UI structure and full-stack reasoning without exposing production secrets or proprietary implementation details.

For live product context: **https://kintega.com**
