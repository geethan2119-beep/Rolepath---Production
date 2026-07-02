# MVP Build Phases

## Team assumption

- 2 full-stack engineers
- 1 product designer
- 1 part-time PM / QA lead

## Phase 0: Foundation

- Create Next.js app and shared TypeScript conventions
- Provision Postgres, object storage, Redis, analytics, and monitoring
- Add Prisma schema and baseline migrations
- Configure environments, secrets, and preview deployments

## Phase 1: Identity

- OAuth sign-in with Google and LinkedIn
- Profile CRUD and onboarding checkpointing
- Public profile pages at `/in/:slug`
- Publish / unpublish flow and audit events

## Phase 2: Resume and recommendations

- Resume upload to object storage
- Parse queue and structured extraction pipeline
- Compliant ingestion from Greenhouse and Lever
- Deterministic recommendation generation and filterable matches

## Phase 3: Pipeline and analytics

- Save jobs and excitement ratings
- Application creation, notes, and follow-up dates
- Dashboard summaries and analytics aggregates
- Event tracking for activation, retention, and outcome metrics

## Phase 4: Beta hardening

- Queue retries and dead-letter handling
- Rate limits and abuse protections
- Privacy and authorization audit
- Monitoring, alerting, and support tooling

## Estimated timeline

### Fast MVP

- Weeks 1-2: foundation
- Weeks 3-5: identity
- Weeks 6-8: resumes and parsing
- Weeks 9-11: jobs and recommendations
- Weeks 12-13: pipeline and analytics
- Weeks 14-16: hardening and closed beta

### More realistic path

- 16-24 weeks total if you want stronger QA, ingestion reliability, and operational readiness before scaling

## Definition of MVP complete

- Real OAuth live
- Public profile publishing works
- Resume upload and parsing pipeline works
- At least one compliant live job source works
- Recommendations are generated server-side
- Users can save, apply, and track jobs end-to-end
- Core product events are instrumented
