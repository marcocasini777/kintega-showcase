# Kintega

**Modern SaaS platform for mobile offer discovery, rewards and monetization workflows.**

Kintega is a full-stack web application designed to let users discover verified offers, complete rewarded actions, earn credits, manage wallet progress and redeem digital rewards through a modern SaaS platform.

> This repository is a public showcase version created for portfolio and recruitment purposes.  
> The original production repository remains private. Sensitive business logic, environment variables, database credentials, provider secrets and private infrastructure configuration are not included.

---

## Live Demo

🌐 **Website:** https://kintega.com

---

## Product Overview

Kintega helps users move from fragmented offer and reward experiences to a structured platform for offers, tasks, wallet tracking and digital rewards.

The platform includes:

- a public landing page
- authentication and onboarding flows
- user dashboard
- offer discovery section
- surveys and task flows
- external offerwall integrations
- click and task tracking
- provider postback handling
- wallet and credit ledger
- reward goals
- redemption requests
- redemption history
- admin dashboard
- users management
- providers management
- tasks management
- rewards management
- fraud and trust-score support
- profitability controls
- multi-provider architecture

---

## Tech Stack

### Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS

### Backend & Database

- Supabase
- PostgreSQL
- Supabase Auth
- Next.js Route Handlers
- Server-side actions

### External Integrations

- CPALead
- CPX Research
- AdGem
- External advertiser callbacks
- Provider postback systems

### Deployment

- Vercel

---

## Key Features

### User Reward Platform

- User onboarding
- Login and authentication
- Offer discovery
- Survey and task flows
- Task launch and status pages
- Wallet overview
- Reward goals
- Redemption requests
- Redemption history
- Responsive user dashboard

### Offerwall & Provider System

- Multi-provider offerwall structure
- CPALead integration
- CPX Research integration
- AdGem integration
- External conversion callbacks
- Provider postback handling
- Click tracking
- Conversion-to-credit logic
- Reversal handling

### Wallet & Rewards Structure

- Wallet account logic
- Credit ledger
- Reward goal tracking
- Redemption flow
- Redemption review workflow
- Reward history
- User progress tracking

### Admin Dashboard

- Admin overview
- Users management
- Provider management
- Tasks management
- Rewards management
- Redemptions review
- Fraud/manual review workflows
- Provider profitability controls
- Admin operations area

### Technical Features

- Protected user routes
- Admin-only routes
- Supabase authentication
- API route handlers
- Server-side business logic
- Database-driven reward logic
- Multi-provider architecture
- Fraud-prevention utilities
- Responsive design
- Cloud deployment on Vercel

---

## Architecture Overview

```mermaid
flowchart LR
    User[User] --> UI[Next.js App Router]
    Admin[Admin] --> UI

    UI --> Auth[Supabase Auth]
    UI --> API[Server Actions / Route Handlers]
    API --> DB[(Supabase PostgreSQL)]
    UI --> Vercel[Vercel Deployment]

    API --> CPALead[CPALead]
    API --> CPX[CPX Research]
    API --> AdGem[AdGem]
    API --> Postbacks[Provider Postbacks]

    Postbacks --> Wallet[Wallet / Credit Ledger]
    Wallet --> Rewards[Rewards / Redemptions]
    API --> Fraud[Fraud & Trust Score Logic]
    API --> Profit[Provider Profitability Controls]

    subgraph Public Area
        Landing[Landing Page]
        Onboarding[Onboarding]
    end

    subgraph User Area
        Dashboard[Dashboard]
        Offers[Offers]
        Surveys[Surveys]
        Tasks[Tasks]
        WalletPage[Wallet]
        RewardsPage[Rewards]
        Redemptions[Redemption History]
    end

    subgraph Admin Area
        AdminDashboard[Admin Dashboard]
        Users[Users]
        Providers[Providers]
        AdminTasks[Tasks]
        AdminRewards[Rewards]
        AdminRedemptions[Redemptions]
        FraudReview[Fraud Review]
        Profitability[Profitability]
    end

    UI --> Landing
    UI --> Onboarding
    UI --> Dashboard
    UI --> Offers
    UI --> Surveys
    UI --> Tasks
    UI --> WalletPage
    UI --> RewardsPage
    UI --> Redemptions
    UI --> AdminDashboard
    UI --> Users
    UI --> Providers
    UI --> AdminTasks
    UI --> AdminRewards
    UI --> AdminRedemptions
    UI --> FraudReview
    UI --> Profitability
```

---

## Route Structure

```text
app/
├── page.tsx                         # Public landing page
├── login/                           # Login flow
├── signup/                          # Sign up flow
├── auth/                            # Auth callbacks and auth routes
├── onboarding/                      # User onboarding
├── dashboard/                       # User dashboard
├── earn/                            # Offer discovery / earn section
├── surveys/                         # Surveys section
├── tasks/                           # Task flow
├── wallet/                          # Wallet and credit overview
├── rewards/                         # Rewards and reward goals
├── redemptions/                     # Redemption history
├── admin/                           # Admin dashboard
│   ├── users/                       # Users management
│   ├── providers/                   # Provider management
│   ├── tasks/                       # Tasks management
│   ├── rewards/                     # Rewards management
│   ├── redemptions/                 # Redemption review
│   ├── fraud/                       # Fraud/manual review workflows
│   └── profitability/               # Provider profitability controls
└── api/                             # API routes and provider callbacks
    ├── cpalead/                     # CPALead integration routes
    ├── cpx/                         # CPX Research integration routes
    ├── adgem/                       # AdGem integration routes
    ├── postback/                    # Generic provider postback handling
    └── rewards/                     # Reward and wallet related endpoints

lib/
├── supabase.ts                      # Supabase client
├── supabase-admin.ts                # Server-side Supabase client
├── auth.ts                          # Authentication helpers
├── providers.ts                     # Provider integration helpers
├── wallet.ts                        # Wallet / credit logic
├── rewards.ts                       # Rewards helpers
├── fraud.ts                         # Fraud and trust score helpers
└── profitability.ts                 # Provider profitability helpers

components/
├── dashboard/                       # Dashboard UI components
├── offers/                          # Offer and task UI components
├── wallet/                          # Wallet UI components
├── rewards/                         # Reward UI components
└── admin/                           # Admin UI components
```

---

## Screenshots

### Landing Page
![Kintega Landing Page](./screenshots/landing-page.png)

### Dashboard Overview
![Kintega Dashboard Overview](./screenshots/dashboard-overview.png)

### Offers Flow
![Kintega Offers Flow](./screenshots/offers-flow.png)

### Wallet Page
![Kintega Wallet Page](./screenshots/wallet-page.png)

### Admin Operations
![Kintega Admin Operations](./screenshots/admin-operations.png)

> Screenshots are showcase views based on the Kintega product structure and UI patterns. Production data, credentials, provider secrets and private infrastructure details are intentionally excluded.

---

## What I Built

I developed Kintega end-to-end, including:

- product concept and functional analysis
- frontend architecture
- responsive UI
- user onboarding flow
- dashboard structure
- offer and task flows
- wallet and reward logic
- redemption flow
- provider integrations
- postback handling logic
- Supabase integration
- authentication logic
- admin dashboard
- fraud and trust-score support
- profitability tools
- Vercel deployment

---

## Code Samples

This repository includes simplified showcase components and helper examples inside `/components-demo`.

They are not the full production codebase, but they demonstrate:

- component structure
- reusable UI patterns
- clean TypeScript usage
- SaaS dashboard thinking
- offer and reward UI logic
- admin workflow structure

---

## Repository Purpose

This public repository exists to show recruiters, founders and technical reviewers how Kintega was structured and what kind of product was built.

The full production application remains private for business and security reasons.
