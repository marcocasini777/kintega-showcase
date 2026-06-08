# API and Integrations

This document summarizes the external integrations and API routes visible in the Kintega source structure.

## Provider integrations

### CPALead
Used for mobile offers and offer click flow.

Relevant routes/modules:

- `app/api/provider/cpalead/offers/route.ts`
- `app/api/provider/cpalead/click/route.ts`
- `lib/providers/cpalead/offers.ts`
- `components/tasks/cpalead-offer-button.tsx`

### CPX Research
Used for survey/offerwall flow and callback conversion events.

Relevant routes/modules:

- `app/api/provider/cpx/surveys/route.ts`
- `app/api/provider/cpx/offerwall/route.ts`
- `app/api/provider/cpx/callback/route.ts`
- `app/surveys/cpx-offerwall.tsx`

### AdGem
Used for external offerwall routing.

Relevant routes/modules:

- `app/api/provider/adgem/offerwall/route.ts`
- `app/earn/adgem/adgem-offerwall.tsx`

### Generic postback layer
Used to normalize and process provider conversion callbacks.

Relevant routes/modules:

- `app/api/postback/[provider]/route.ts`
- `lib/providers/normalizers.ts`
- `lib/providers/security.ts`
- `lib/fraud/postback.ts`
- `lib/wallet/ledger.ts`

## Internal API routes

### User/wallet/reward APIs

- `app/api/wallet/route.ts`
- `app/api/rewards/[rewardId]/redeem/route.ts`
- `app/api/tasks/[taskId]/click/route.ts`
- `app/api/offerwall/router/route.ts`

### Admin APIs

- `app/api/admin/users/[userId]/route.ts`
- `app/api/admin/redemptions/[redemptionId]/route.ts`
- `app/api/admin/reviews/[fraudFlagId]/route.ts`
- `app/api/admin/profitability/snapshot/route.ts`
- `app/api/admin/profitability/auto-pause/route.ts`
- `app/api/admin/cron/admin-profitability/route.ts`
- `app/api/admin/profit-rules/[ruleId]/route.ts`

## Security considerations

The real production project uses environment variables and provider secrets. They are not included in this public showcase.

This repository intentionally excludes:

- API keys
- shared secrets
- service role keys
- database dumps
- Supabase RLS policies
- production configuration
