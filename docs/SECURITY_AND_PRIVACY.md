# Security and Privacy Review

This public showcase was prepared to avoid exposing production-sensitive implementation details.

## Excluded from the public repository

- `.env` files
- Supabase service role keys
- Supabase anon keys
- provider API keys
- provider shared secrets
- HMAC secrets
- database dumps
- production RLS policies
- real user data
- private business logic and full backend source

## Security-related concepts visible in the private project structure

- protected route guards
- admin-only route checks
- provider token/HMAC verification helpers
- request metadata extraction
- IP hashing utilities
- click protection
- postback event logging
- suspicious conversion handling
- fraud flag creation
- trust score adjustment
- reversal handling

## Environment variable references detected in private source

For safety, actual values are not included. The private project references environment variables for Supabase, provider APIs, postback secrets, cron protection and site configuration.

## Public showcase policy

This repository is designed for recruiters and technical evaluators. It shows architecture, UI, product scope and selected safe component examples without making the production app clonable.
