# Technical Architecture

Kintega is structured as a SaaS-style full-stack application built with Next.js App Router and Supabase.

## High-level layers

1. **Public layer**
   - landing page
   - authentication pages
   - terms/privacy pages

2. **Authenticated user layer**
   - dashboard
   - earn/offers
   - surveys
   - tasks
   - wallet
   - goals
   - rewards history

3. **Provider integration layer**
   - CPALead offer fetching and click tracking
   - CPX Research surveys/offerwall/callbacks
   - AdGem offerwall routing
   - generic postback handler for conversion events

4. **Business logic layer**
   - wallet credits
   - conversion ledger
   - reward goals
   - redemption requests
   - trust score/fraud checks
   - profitability controls

5. **Admin operations layer**
   - users
   - providers
   - tasks
   - rewards
   - redemptions
   - fraud reviews
   - profitability dashboard
   - auto-pause logic

6. **Data layer**
   - Supabase Auth
   - PostgreSQL tables
   - server-side Supabase admin client for protected operations

## Inferred route groups from source

- public: `/`, `/login`, `/signup`, `/forgot-password`, `/reset-password`, `/privacy`, `/terms`
- user: `/dashboard`, `/earn/*`, `/surveys`, `/tasks/*`, `/wallet`, `/goals`, `/rewards/history`
- admin: `/admin/*`
- API: `/api/provider/*`, `/api/postback/*`, `/api/wallet`, `/api/rewards/*`, `/api/admin/*`

## External systems represented in the codebase

- Supabase Auth and PostgreSQL
- CPALead
- CPX Research
- AdGem
- generic postback/callback providers
- Vercel deployment
