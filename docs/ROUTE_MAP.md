# Route Map

Generated from the project file structure provided for the showcase.

## Pages

- `app/admin/page.tsx`
- `app/admin/profitability/page.tsx`
- `app/admin/providers/page.tsx`
- `app/admin/redemptions/page.tsx`
- `app/admin/reviews/page.tsx`
- `app/admin/rewards/page.tsx`
- `app/admin/tasks/page.tsx`
- `app/admin/users/page.tsx`
- `app/dashboard/page.tsx`
- `app/earn/adgem/page.tsx`
- `app/earn/cpalead/page.tsx`
- `app/forgot-password/page.tsx`
- `app/goals/page.tsx`
- `app/login/page.tsx`
- `app/onboarding/page.tsx`
- `app/page.tsx`
- `app/privacy/page.tsx`
- `app/reset-password/page.tsx`
- `app/rewards/history/page.tsx`
- `app/signup/page.tsx`
- `app/surveys/page.tsx`
- `app/tasks/launch/[clickCode]/page.tsx`
- `app/tasks/page.tsx`
- `app/tasks/status/[clickCode]/page.tsx`
- `app/terms/page.tsx`
- `app/wallet/page.tsx`

## API Routes

- `app/api/admin/cron/admin-profitability/route.ts`
- `app/api/admin/profit-rules/[ruleId]/route.ts`
- `app/api/admin/profitability/auto-pause/route.ts`
- `app/api/admin/profitability/snapshot/route.ts`
- `app/api/admin/providers/[providerId]/profit-action/route.ts`
- `app/api/admin/redemptions/[redemptionId]/route.ts`
- `app/api/admin/reviews/[fraudFlagId]/route.ts`
- `app/api/admin/task-mappings/[mappingId]/profit-action/route.ts`
- `app/api/admin/users/[userId]/route.ts`
- `app/api/offerwall/router/route.ts`
- `app/api/postback/[provider]/route.ts`
- `app/api/provider/adgem/offerwall/route.ts`
- `app/api/provider/cpalead/click/route.ts`
- `app/api/provider/cpalead/offers/route.ts`
- `app/api/provider/cpx/callback/route.ts`
- `app/api/provider/cpx/offerwall/route.ts`
- `app/api/provider/cpx/surveys/route.ts`
- `app/api/rewards/[rewardId]/redeem/route.ts`
- `app/api/tasks/[taskId]/click/route.ts`
- `app/api/wallet/route.ts`

## Components

- `components/admin/admin-shell.tsx`
- `components/admin/admin-sidebar.tsx`
- `components/admin/fraud-flag-action-panel.tsx`
- `components/admin/mapping-profit-action-panel.tsx`
- `components/admin/profit-rule-action-panel.tsx`
- `components/admin/profitability-controls.tsx`
- `components/admin/provider-profit-action-panel.tsx`
- `components/admin/redemption-action-panel.tsx`
- `components/admin/user-action-panel.tsx`
- `components/admin/user-admin-action-panel.tsx`
- `components/app/app-navbar-client.tsx`
- `components/app/app-navbar.tsx`
- `components/app/mobile-bottom-nav.tsx`
- `components/app/page-shell.tsx`
- `components/auth/logout-button.tsx`
- `components/cookie-banner.tsx`
- `components/layout/footer.tsx`
- `components/offerwall/smart-earn-button.tsx`
- `components/rewards/redeem-button.tsx`
- `components/tasks/cpalead-offer-button.tsx`
- `components/tasks/start-task-button.tsx`
- `components/ui/page-hero.tsx`
- `components/ui/stat-card.tsx`
- `components/ui/status-badge.tsx`

## Business Logic Modules

- `lib/admin/admin-decision-logs.ts`
- `lib/admin/auto-pause.ts`
- `lib/admin/economics.ts`
- `lib/admin/profitability.ts`
- `lib/admin/redemptions.ts`
- `lib/admin/reviews.ts`
- `lib/admin/user-emails.ts`
- `lib/admin/users.ts`
- `lib/analytics/tracking.ts`
- `lib/auth/guards.ts`
- `lib/fraud/postback.ts`
- `lib/fraud/rules.ts`
- `lib/fraud/trust-score.ts`
- `lib/offerwall/router.ts`
- `lib/profitability/credits.ts`
- `lib/providers/cpalead/offers.ts`
- `lib/providers/helpers.ts`
- `lib/providers/normalizers.ts`
- `lib/providers/security.ts`
- `lib/providers/types.ts`
- `lib/security/ip.ts`
- `lib/security/request-meta.ts`
- `lib/supabase/admin.ts`
- `lib/supabase/client.ts`
- `lib/supabase/middleware.ts`
- `lib/supabase/server.ts`
- `lib/tasks/click-protection.ts`
- `lib/tasks/query.ts`
- `lib/users/bootstrap-user.ts`
- `lib/wallet/conversion-credits.ts`
- `lib/wallet/ledger.ts`
