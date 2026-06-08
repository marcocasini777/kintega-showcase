# Data Model Overview

The following table names were inferred from Supabase query usage in the source structure. This is not a database dump and does not expose schemas, policies or private data.

- `admin_decision_logs`
- `daily_economic_snapshots`
- `fraud_flags`
- `internal_tasks`
- `manual_reviews`
- `offerwall_routing_logs`
- `platform_settings`
- `profiles`
- `profit_rules`
- `provider_conversions`
- `provider_offers`
- `provider_performance_stats`
- `provider_postback_events`
- `provider_settings`
- `providers`
- `reward_catalog`
- `reward_redemptions`
- `task_clicks`
- `task_provider_mappings`
- `user_ad_profiles`
- `user_events`
- `user_reward_goals`
- `wallet_accounts`
- `wallet_transactions`


## Main domain areas

- **Users and profiles:** account metadata, user status and trust score
- **Providers:** offerwall providers, provider settings and provider performance stats
- **Tasks/offers:** internal tasks, provider mappings and click tracking
- **Conversions:** provider postback events and conversion records
- **Wallet:** wallet accounts and transaction ledger
- **Rewards:** reward catalog, goals and redemption requests
- **Fraud/review:** fraud flags and manual review workflows
- **Profitability:** profit rules, daily snapshots and provider/mapping controls

Sensitive schema details, RLS policies and production data are intentionally excluded.
